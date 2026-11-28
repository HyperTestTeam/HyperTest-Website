import json
import re

from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.core.validators import validate_email
from django.core.exceptions import ValidationError

from .models import ContactInquiry


@csrf_exempt
def submit_contact(request):

    if request.method != "POST":
        return JsonResponse(
            {"error": "Only POST method is allowed."},
            status=405
        )

    try:
        data = json.loads(request.body)

        name = data.get("name", "").strip()
        company = data.get("company", "").strip()
        phone = data.get("phone", "").strip()
        email = data.get("email", "").strip()
        subject = data.get("subject", "").strip()
        message = data.get("message", "").strip()

        # NAME VALIDATION
        if not name:
            return JsonResponse(
                {"error": "Name is required."},
                status=400
            )

        if not re.fullmatch(r"[A-Za-z\s]+", name):
            return JsonResponse(
                {"error": "Name must contain letters and spaces only."},
                status=400
            )

        # PHONE VALIDATION
        if not re.fullmatch(r"[6-9]\d{9}", phone):
            return JsonResponse(
                {"error": "Enter a valid 10-digit phone number."},
                status=400
            )

        # EMAIL VALIDATION
        try:
            validate_email(email)
        except ValidationError:
            return JsonResponse(
                {"error": "Enter a valid email address."},
                status=400
            )

        # SUBJECT VALIDATION
        if not subject:
            return JsonResponse(
                {"error": "Subject is required."},
                status=400
            )

        # MESSAGE VALIDATION
        if not message:
            return JsonResponse(
                {"error": "Message is required."},
                status=400
            )

        # SAVE TO DATABASE
        inquiry = ContactInquiry.objects.create(
            name=name,
            company=company,
            phone=phone,
            email=email,
            subject=subject,
            message=message
        )

        return JsonResponse(
            {
                "success": True,
                "message": "Your inquiry has been submitted successfully."
            },
            status=201
        )

    except json.JSONDecodeError:
        return JsonResponse(
            {"error": "Invalid JSON data."},
            status=400
        )

    except Exception as e:
        return JsonResponse(
            {"error": "Something went wrong while submitting your inquiry."},
            status=500
        )