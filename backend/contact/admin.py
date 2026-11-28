from django.contrib import admin
from .models import ContactInquiry


@admin.register(ContactInquiry)
class ContactInquiryAdmin(admin.ModelAdmin):
    list_display = ('name', 'company', 'phone', 'email', 'subject', 'created_at')
    search_fields = ('name', 'company', 'email', 'subject')
    list_filter = ('created_at',)
    ordering = ('-created_at',)