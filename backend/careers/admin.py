from django.contrib import admin
from .models import CareerApplication


@admin.register(CareerApplication)
class CareerApplicationAdmin(admin.ModelAdmin):

    list_display = (
        "full_name",
        "application_type",
        "email",
        "phone",
        "qualification",
        "position",
        "submitted_at",
    )

    search_fields = (
        "full_name",
        "email",
        "phone",
        "position",
    )

    list_filter = (
        "application_type",
        "qualification",
        "submitted_at",
    )

    ordering = ("-submitted_at",)