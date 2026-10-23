from django.contrib import admin
from .models import ContactEnquiry, JobApplication
from django.conf import settings
from django.core.exceptions import PermissionDenied
from django.http import FileResponse, Http404
from django.urls import path, reverse
from django.utils.html import format_html

@admin.register(ContactEnquiry)
class ContactEnquiryAdmin(admin.ModelAdmin):

    list_display = (
        "full_name",
        "email",
        "service",
        "submitted_at",
    )

    list_filter = (
        "service",
        "submitted_at",
    )

    search_fields = (
        "full_name",
        "email",
        "message",
    )

    readonly_fields = (
        "submitted_at",
    )

    ordering = (
        "-submitted_at",
    )



# ==========================================
# CAREERS - JOB APPLICATION ADMIN
# ==========================================

@admin.register(JobApplication)
class JobApplicationAdmin(admin.ModelAdmin):

    list_display = (
        "full_name",
        "email",
        "position",
        "submitted_at",
        "download_resume_link",
    )

    list_filter = (
        "submitted_at",
    )

    search_fields = (
        "full_name",
        "email",
        "phone",
        "position",
    )

    readonly_fields = (
        "full_name",
        "email",
        "phone",
        "position",
        "download_resume_link",
        "cover_note",
        "privacy_acknowledged",
        "submitted_at",
    )

    ordering = (
        "-submitted_at",
    )

    # Prevent manual creation of applications

    def has_add_permission(self, request):
        return False

    # Prevent editing submitted applications

    def has_change_permission(self, request, obj=None):
        return False

    # =====================================
    # SECURE RÉSUMÉ DOWNLOAD LINK
    # =====================================

    @admin.display(description="Résumé")
    def download_resume_link(self, obj):

        if not obj or not obj.resume:
            return "No résumé uploaded"

        url = reverse(
            "admin:website_jobapplication_resume",
            args=[obj.pk]
        )

        return format_html(
            '<a href="{}">Download Résumé</a>',
            url
        )

    # =====================================
    # CUSTOM ADMIN URL
    # =====================================

    def get_urls(self):

        custom_urls = [
            path(
                "<int:application_id>/resume/",
                self.admin_site.admin_view(
                    self.download_resume
                ),
                name="website_jobapplication_resume",
            ),
        ]

        return custom_urls + super().get_urls()

    # =====================================
    # PERMISSION-PROTECTED FILE DOWNLOAD
    # =====================================

    def download_resume(self, request, application_id):

        if not self.has_view_permission(request):
            raise PermissionDenied

        application = self.get_object(
            request,
            application_id
        )

        if application is None or not application.resume:
            raise Http404("Résumé not found.")

        try:
            resume_file = application.resume.open("rb")
        except (OSError, ValueError):
            raise Http404("Résumé file not found.")

        filename = application.resume.name.rsplit("/", 1)[-1]

        return FileResponse(
            resume_file,
            as_attachment=True,
            filename=filename
        )
