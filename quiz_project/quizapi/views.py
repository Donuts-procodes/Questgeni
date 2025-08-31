from rest_framework import viewsets, status
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from .models import QuizAttempt
from .serializers import QuizAttemptSerializer
from rest_framework.decorators import action
from django.utils import timezone
import requests
import os

class QuizAttemptViewSet(viewsets.ModelViewSet):
    queryset = QuizAttempt.objects.all()
    serializer_class = QuizAttemptSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return QuizAttempt.objects.filter(user=self.request.user).order_by('-start_time')

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

    @action(detail=True, methods=['post'])
    def submit(self, request, pk=None):
        quiz_attempt = self.get_object()
        if quiz_attempt.status == 'completed':
            return Response({"detail": "Quiz already submitted."}, status=status.HTTP_400_BAD_REQUEST)

        responses = quiz_attempt.responses.all()
        correct = sum([r.is_correct for r in responses])
        total = responses.count()
        score = (correct / total) * 100 if total > 0 else 0

        quiz_attempt.score = score
        quiz_attempt.status = 'completed'
        quiz_attempt.end_time = timezone.now()
        quiz_attempt.save()

        return Response({"score": score, "message": "Quiz submitted successfully."})

    @action(detail=False, methods=['post'])
    def generate_questions(self, request):
        data = request.data
        topic = data.get("topic")
        difficulty = data.get("difficulty")
        count = data.get("number_of_questions", 10)

        prompt = f"Generate {count} multiple-choice questions with 4 options and the correct option index for the topic '{topic}' at {difficulty} difficulty. Format: question, options array, correct option index."

        api_key = os.getenv("PERPLEXITY_API_KEY")
        if not api_key:
            return Response({"error": "API key not configured."}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

        headers = {
            "Authorization": f"Bearer {api_key}",
            "Content-Type": "application/json"
        }
        payload = {
            "prompt": prompt,
            "max_tokens": 1000,
            "temperature": 0.7,
        }

        url = "https://api.perplexity.ai/generate"  # Please update with the current valid API endpoint

        try:
            resp = requests.post(url, json=payload, headers=headers)
            resp.raise_for_status()
            resp_data = resp.json()
            questions = resp_data.get("questions", [])
            return Response({"questions": questions})
        except Exception as e:
            return Response({"error": str(e)}, status=status.HTTP_502_BAD_GATEWAY)
