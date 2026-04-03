from rest_framework import serializers
from django.contrib.auth.models import User
from .models import Movie, WatchList, WatchHistory


class MovieSerializer(serializers.ModelSerializer):
    class Meta:
        model = Movie
        fields = '__all__'


class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = ['username', 'email', 'password']

    def create(self, validated_data):
        user = User.objects.create_user(
            username=validated_data['username'],
            email=validated_data['email'],
            password=validated_data['password']
        )
        return user


class WatchListSerializer(serializers.ModelSerializer):
    movie = MovieSerializer()

    class Meta:
        model = WatchList
        fields = ['id', 'movie']


class WatchHistorySerializer(serializers.ModelSerializer):
    movie = MovieSerializer()

    class Meta:
        model = WatchHistory
        fields = ['id', 'movie', 'watched_at']


class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'is_active']