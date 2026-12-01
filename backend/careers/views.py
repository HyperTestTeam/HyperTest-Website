
import re
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_POST
from .models import CareerApplication


@csrf_exempt
@require_POST
def submit_application(request):

    full_name = request.POST.get("full_name", "").strip()
    application_type = request.POST.get("application_type", "").strip()
    employee_id = request.POST.get("employee_id", "").strip()
    current_role = request.POST.get("current_role", "").strip()
    email = request.POST.get("email", "").strip()
    phone = request.POST.get("phone", "").strip()
    college_department = request.POST.get("college_department", "").strip()
    qualification = request.POST.get("qualification", "").strip()
    position = request.POST.get("position", "").strip()
    resume = request.FILES.get("resume")

    # Normalize application type
    # Employment and Career Progression are treated as Internal Hiring

    if application_type.lower() in ["employment", "career progression"]:
        application_type = "Internal Hiring"

    allowed_types = [
        "Internships",
        "Training",
        "Placements",
        "Internal Hiring",
    ]

    # Application type validation
    if application_type not in allowed_types:
        return JsonResponse(
            {"error": "Invalid application type."},
            status=400
        )

    # Required fields validation
    if not all([full_name, email, phone, qualification, position]):
        return JsonResponse(
            {"error": "Please fill all required fields."},
            status=400
        )

    # Name validation
    if not re.fullmatch(r"[A-Za-z ]+", full_name):
        return JsonResponse(
            {"error": "Name must contain only letters and spaces."},
            status=400
        )

    # Email validation - Gmail.com OR gm.co
    email_regex = r"[A-Za-z][A-Za-z0-9._%+-]*@(gmail\.com|gm\.co)"

    if not re.fullmatch(email_regex, email):
        return JsonResponse(
            {
                "error": "Enter a valid email starting with an alphabet and ending with @gmail.com or @gm.co."
            },
            status=400
        )

    # Phone validation
    if not re.fullmatch(r"[6-9]\d{9}", phone):
        return JsonResponse(
            {
                "error": "Phone number must contain 10 digits and start with 6, 7, 8 or 9."
            },
            status=400
        )

    # Internal Hiring validation
    if application_type == "Internal Hiring":

        if not employee_id or not college_department:
            return JsonResponse(
                {"error": "Employee ID and current department are required."},
                status=400
            )

    # Current role validation for Internal Hiring
    if application_type == "Internal Hiring" and current_role:

        if not re.fullmatch(r"[A-Za-z ]+", current_role):
            return JsonResponse(
                {"error": "Current role must contain only letters and spaces."},
                status=400
            )

    # Resume validation
    if not resume:
        return JsonResponse(
            {"error": "Resume is required."},
            status=400
        )

    # Resume extension validation
    file_extension = (
        resume.name.lower().rsplit(".", 1)[-1]
        if "." in resume.name
        else ""
    )

    if file_extension not in ["pdf", "docx"]:
        return JsonResponse(
            {"error": "Upload PDF or DOCX resume only."},
            status=400
        )

    # Resume size validation - 2MB
    if resume.size > 2 * 1024 * 1024:
        return JsonResponse(
            {"error": "Resume must be below 2 MB."},
            status=400
        )

    # Save application to MySQL
    application = CareerApplication.objects.create(
        full_name=full_name,
        application_type=application_type,
        employee_id=employee_id or None,
        current_role=current_role or None,
        email=email,
        phone=phone,
        college_department=college_department or None,
        qualification=qualification,
        position=position,
        resume=resume,
    )

    # Success response
    return JsonResponse(
        {
            "message": "Application submitted successfully!",
            "application_id": application.id,
        },
        status=201
    )
