
from django.db import models


class CareerApplication(models.Model):

    APPLICATION_TYPES = [
        ("Internships", "Internships"),
        ("Training", "Training"),
        ("Placements", "Placements"),
        ("Internal Hiring", "Internal Hiring"),
    ]

    full_name = models.CharField(max_length=150)

    application_type = models.CharField(
        max_length=50,
        choices=APPLICATION_TYPES
    )

    employee_id = models.CharField(
        max_length=100,
        blank=True,
        null=True
    )

    current_role = models.CharField(
        max_length=150,
        blank=True,
        null=True
    )

    email = models.EmailField(max_length=254)

    phone = models.CharField(max_length=10)

    college_department = models.CharField(
        max_length=200,
        blank=True,
        null=True
    )

    qualification = models.CharField(max_length=100)

    position = models.CharField(max_length=200)

    resume = models.FileField(upload_to="careers/resumes/")

    submitted_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.full_name} - {self.application_type}"

    class Meta:
        ordering = ["-submitted_at"]
