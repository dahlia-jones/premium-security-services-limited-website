
from django.db import models
from .storage import private_resume_storage


# ========== CONTACT US ENQUIRIES ==========

class ContactEnquiry(models.Model):

    SERVICE_CHOICES = [
        ("armed-estate-constables", "Armed Estate Constables"),
        ("unarmed-security-officers", "Unarmed Security Officers"),
        ("land-surveillance", "Land Surveillance"),
        ("mobile-patrols", "Mobile Patrols"),
        ("risk-assessments", "Risk Assessments"),
        ("rapid-response", "Rapid Response"),
        ("general-enquiry", "General Enquiry"),
    ]

    full_name = models.CharField(max_length=150)

    email = models.EmailField()

    phone = models.CharField(
        max_length=30,
        blank=True
    )

    service = models.CharField(
        max_length=50,
        choices=SERVICE_CHOICES
    )

    message = models.TextField(max_length=5000)

    submitted_at = models.DateTimeField(
        auto_now_add=True
    )

    def __str__(self):
        return f"{self.full_name} - {self.get_service_display()}"

    class Meta:
        ordering = ["-submitted_at"]
        verbose_name = "Contact Enquiry"
        verbose_name_plural = "Contact Enquiries"



# ==========================================
# CAREERS - JOB APPLICATION MODEL
# ==========================================

class JobApplication(models.Model):

    full_name = models.CharField(
        max_length=150
    )

    email = models.EmailField()

    phone = models.CharField(
        max_length=30
    )

    position = models.CharField(
        max_length=150
    )

    resume = models.FileField(
    upload_to="",
    storage=private_resume_storage
    )


    cover_note = models.TextField(
        max_length=5000,
        blank=True
    )

    privacy_acknowledged = models.BooleanField(
        default=False
    )

    submitted_at = models.DateTimeField(
        auto_now_add=True
    )

    def __str__(self):
        return (
            f"{self.full_name} - "
            f"{self.position}"
        )

    class Meta:
        ordering = ["-submitted_at"]
        verbose_name = "Job Application"
        verbose_name_plural = "Job Applications"
