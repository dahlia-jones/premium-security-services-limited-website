from django.shortcuts import render, redirect
from django.contrib import messages
from django.urls import reverse

from .forms import ContactEnquiryForm, JobApplicationForm
from django_ratelimit.decorators import ratelimit
from django.http import HttpResponse

from django.conf import settings
from django.core.mail import EmailMessage
import logging
# ========== HOME PAGE ==========

def home(request):
    return render(request, "website/home.html")


# ========== ABOUT US PAGES ==========

def about(request):
    return render(request, "website/about.html")


def executive_team(request):
    return render(request, "website/executive_team.html")


# ========== SERVICES PAGE ==========

def services(request):
    return render(request, "website/services.html")


# ========== NEWS PAGE ==========
def blog(request):
    return render(request, "website/blog.html")


# ========== CONTACT US PAGE ==========

logger = logging.getLogger(__name__)

@ratelimit(
    key="ip",
    rate="5/h",
    method="POST",
    block=False
)

def contact(request):

    if getattr(request, "limited", False):
        response = HttpResponse(
            "Too many enquiry submissions. "
            "Please try again later.",
            status=429
        )
        response["Retry-After"] = "3600"
        return response

    
    if request.method == "POST":

        # Reject basic automated submissions
        if is_spam_submission(request):
            return redirect("website:contact")

        form = ContactEnquiryForm(request.POST)

        if form.is_valid():

            # Save the enquiry to the database
            enquiry = form.save()

            # Prepare the notification email
            subject = (
                f"New PSSL Website Enquiry - "
                f"#{enquiry.pk}"
            )

            email_message = (
                "A new enquiry has been submitted "
                "through the PSSL website.\n\n"

                f"Name: {enquiry.full_name}\n"
                f"Email: {enquiry.email}\n"
                f"Phone: {enquiry.phone or 'Not provided'}\n"
                f"Service: {enquiry.get_service_display()}\n\n"

                f"Message:\n{enquiry.message}\n\n"

                f"Submitted: {enquiry.submitted_at}\n"
                f"Enquiry ID: {enquiry.pk}"
            )

            # Send notification to PSSL
            try:

                notification = EmailMessage(
                    subject=subject,
                    body=email_message,
                    from_email=settings.DEFAULT_FROM_EMAIL,
                    to=[settings.PSSL_CONTACT_EMAIL],
                    reply_to=[enquiry.email],
                )

                notification.send(fail_silently=False)

            except Exception:

                logger.exception(
                    "Email notification failed for enquiry %s",
                    enquiry.pk
                )

            # Confirm successful enquiry submission
            messages.success(
                request,
                "Thank you for contacting PSSL. "
                "Your enquiry has been received successfully."
            )

            return redirect("website:contact")

    else:

        form = ContactEnquiryForm()

    return render(
        request,
        "website/contact.html",
        {"form": form}
    )

# ========== CAREERS PAGE ==========

# ==========================================
# CAREERS PAGE - APPLICATION SUBMISSION
# ==========================================

@ratelimit(
    key="ip",
    rate="3/h",
    method="POST",
    block=False
)

def careers(request):

    if getattr(request, "limited", False):
        response = HttpResponse(
            "Too many application submissions. "
            "Please try again later.",
            status=429
        )
        response["Retry-After"] = "3600"
        return response


    if request.method == "POST":

        # Reject basic automated submissions
        if is_spam_submission(request):
            return redirect("website:careers")

        form = JobApplicationForm(
            request.POST,
            request.FILES
        )

        if form.is_valid():

            # Save applicant details and résumé
            application = form.save()

            # Prepare the email notification
            subject = (
                f"New PSSL Job Application - "
                f"#{application.pk}"
            )

            email_message = (
                "A new job application has been submitted "
                "through the PSSL website.\n\n"

                f"Application ID: {application.pk}\n"
                f"Full Name: {application.full_name}\n"
                f"Email: {application.email}\n"
                f"Phone: {application.phone}\n"
                f"Position of Interest: {application.position}\n\n"

                f"Submitted: {application.submitted_at}\n\n"

                "The applicant's résumé has been stored "
                "privately. Please use the authorised "
                "administrative process to review it."
            )

            # Send notification to PSSL
            try:

                notification = EmailMessage(
                    subject=subject,
                    body=email_message,
                    from_email=settings.DEFAULT_FROM_EMAIL,
                    to=[settings.PSSL_CAREERS_EMAIL],
                    reply_to=[application.email],
                )

                notification.send(fail_silently=False)

            except Exception:

                logger.exception(
                    "Email notification failed for "
                    "job application %s",
                    application.pk
                )

            # Display success confirmation
            messages.success(
                request,
                "Thank you for your interest in joining PSSL. "
                "Your application has been received successfully."
            )

            return redirect("website:careers")

    else:

        form = JobApplicationForm()

    return render(
        request,
        "website/careers.html",
        {
            "form": form
        }
    )

# ==========================================
# WEBSITE FORM SPAM PROTECTION
# ==========================================

def is_spam_submission(request):

    return bool(
        request.POST.get("company_website", "").strip()
    )


# ========== PRIVACY NOTICE PAGE ==========

def privacy(request):
    return render(request, "website/privacy.html")



# ========== SEARCH BAR =============
def search(request):
    query = request.GET.get("q", "").strip()

    searchable_pages = [
        {
            "title": "Home",
            "description": "Premium Security Services Ltd.",
            "keywords": "home security company pssl",
            "url": reverse("website:home"),
        },
        {
            "title": "About Us",
            "description": "Learn about PSSL and our history.",
            "keywords": "about company history story",
            "url": reverse("website:about"),
        },
        {
            "title": "Our Services",
            "description": "Explore our professional security services.",
            "keywords": (
                "security armed officers unarmed officers "
                "mobile patrols surveillance rapid response "
                "risk assessments"
            ),
            "url": reverse("website:services"),
        },
        {
            "title": "Careers",
            "description": "Explore employment opportunities at PSSL.",
            "keywords": (
                "careers jobs employment recruitment "
                "application resume security officer"
            ),
            "url": reverse("website:careers"),
        },
        {
            "title": "Contact Us",
            "description": "Contact our team for enquiries.",
            "keywords": "contact email phone enquiries quotation",
            "url": reverse("website:contact"),
        },
        {
            "title": "News & Insights",
            "description": (
                "Read about PSSL's 24th anniversary "
                "church service and company events."
            ),
            "keywords": (
                "news blog anniversary church service "
                "christmas celebration company events"
            ),
            "url": reverse("website:blog"),
        },
    ]

    results = []

    if query:
        words = query.casefold().split()

        for page in searchable_pages:
            searchable_text = " ".join([
                page["title"],
                page["description"],
                page["keywords"],
            ]).casefold()

            if all(word in searchable_text for word in words):
                results.append(page)

    return render(
        request,
        "website/search_results.html",
        {
            "query": query,
            "results": results,
        },
    )