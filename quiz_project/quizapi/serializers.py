from rest_framework import serializers
from .models import QuizAttempt, QuestionResponse

class QuestionResponseSerializer(serializers.ModelSerializer):
    class Meta:
        model = QuestionResponse
        fields = '__all__'

class QuizAttemptSerializer(serializers.ModelSerializer):
    responses = QuestionResponseSerializer(many=True, required=False)

    class Meta:
        model = QuizAttempt
        fields = '__all__'

    def create(self, validated_data):
        responses_data = validated_data.pop('responses', [])
        quiz_attempt = QuizAttempt.objects.create(**validated_data)
        for response_data in responses_data:
            QuestionResponse.objects.create(quiz_attempt=quiz_attempt, **response_data)
        return quiz_attempt

    def update(self, instance, validated_data):
        responses_data = validated_data.pop('responses', [])
        for attr, value in validated_data.items():
            setattr(instance, attr, value)
        instance.save()
        for response_data in responses_data:
            resp_id = response_data.get('id', None)
            if resp_id:
                resp = QuestionResponse.objects.get(id=resp_id, quiz_attempt=instance)
                for attr, val in response_data.items():
                    setattr(resp, attr, val)
                resp.save()
            else:
                QuestionResponse.objects.create(quiz_attempt=instance, **response_data)
        return instance
