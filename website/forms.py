
from django import forms

from .models import ContactEnquiry

import zipfile

from django import forms

from .models import ContactEnquiry, JobApplication


# ========== CONTACT US FORM ==========

class ContactEnquiryForm(forms.ModelForm):

    class Meta:
        model = ContactEnquiry

        fields = [
            "full_name",
            "email",
            "phone",
            "service",
            "message",
        ]

    def clean_full_name(self):
        name = self.cleaned_data["full_name"].strip()

        if len(name) < 2:
            raise forms.ValidationError(
                "Please enter your full name."
            )

        return name

    def clean_message(self):
        message = self.cleaned_data["message"].strip()

        if len(message) < 10:
            raise forms.ValidationError(
                "Please enter a message of at least 10 characters."
            )

        return message


# ==========================================
# CAREERS - JOB APPLICATION FORM
# ==========================================

class JobApplicationForm(forms.ModelForm):

    privacy_acknowledged = forms.BooleanField(
        required=True,
        error_messages={
            "required": (
                "Please acknowledge the Privacy Notice "
                "before submitting your application."
            )
        }
    )

    class Meta:
        model = JobApplication

        fields = [
            "full_name",
            "email",
            "phone",
            "position",
            "resume",
            "cover_note",
            "privacy_acknowledged",
        ]

    # ========== FULL NAME VALIDATION ==========

    def clean_full_name(self):

        name = self.cleaned_data["full_name"].strip()

        if len(name) < 2:
            raise forms.ValidationError(
                "Please enter your full name."
            )

        return name

    # ========== PHONE VALIDATION ==========

    def clean_phone(self):

        phone = self.cleaned_data["phone"].strip()

        if len(phone) < 7:
            raise forms.ValidationError(
                "Please enter a valid phone number."
            )

        return phone

    # ========== POSITION VALIDATION ==========

    def clean_position(self):

        position = self.cleaned_data["position"].strip()

        if len(position) < 2:
            raise forms.ValidationError(
                "Please enter your position of interest."
            )

        return position

    # ========== RESUME VALIDATION ==========

    def clean_resume(self):

        resume = self.cleaned_data["resume"]

        max_file_size = 5 * 1024 * 1024

        # Check file size
        if resume.size > max_file_size:
            raise forms.ValidationError(
                "Your résumé must not exceed 5 MB."
            )

        # Check the file extension
        filename = resume.name.lower()

        if not filename.endswith((".pdf", ".docx")):
            raise forms.ValidationError(
                "Please upload a PDF or DOCX résumé."
            )

        # Check basic file structure
        try:
            resume.seek(0)

            if filename.endswith(".pdf"):

                if not resume.read(5) == b"%PDF-":
                    raise forms.ValidationError(
                        "The uploaded PDF is not valid."
                    )

            elif filename.endswith(".docx"):

                if not zipfile.is_zipfile(resume):
                    raise forms.ValidationError(
                        "The uploaded DOCX is not valid."
                    )

                resume.seek(0)

                with zipfile.ZipFile(resume) as document:
                    if "word/document.xml" not in document.namelist():
                        raise forms.ValidationError(
                            "The uploaded DOCX is not valid."
                        )

        finally:
            resume.seek(0)

        return resume

