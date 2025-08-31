from django.db import models
from django.contrib.auth.models import User
from django.utils import timezone
import jsonfield

class QuizAttempt(models.Model):
    STATUS_CHOICES = [
        ('in_progress', 'In Progress'),
        ('completed', 'Completed'),
    ]
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    topic = models.CharField(max_length=200)
    difficulty = models.CharField(max_length=50)
    number_of_questions = models.PositiveIntegerField()
    start_time = models.DateTimeField(default=timezone.now)
    end_time = models.DateTimeField(null=True, blank=True)
    score = models.FloatField(null=True, blank=True)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='in_progress')
    deadline_seconds = models.PositiveIntegerField(default=0)  # Time limit in seconds

    def time_expired(self):
        if not self.start_time or self.deadline_seconds == 0:
            return False
        return timezone.now() > self.start_time + timezone.timedelta(seconds=self.deadline_seconds)

class QuestionResponse(models.Model):
    quiz_attempt = models.ForeignKey(QuizAttempt, on_delete=models.CASCADE, related_name='responses')
    question_text = models.TextField()
    options = jsonfield.JSONField()  # List of option strings
    user_selected_option = models.PositiveIntegerField(null=True, blank=True)
    correct_option = models.PositiveIntegerField()
    is_correct = models.BooleanField(default=False)
