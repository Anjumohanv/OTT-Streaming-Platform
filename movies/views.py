from django.contrib.auth.models import User
from django.contrib.auth import authenticate
from django.db.models import Count

from rest_framework.viewsets import ModelViewSet
from rest_framework.decorators import api_view, permission_classes, authentication_classes
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework.authtoken.models import Token
from rest_framework.authentication import TokenAuthentication

from .models import Movie, WatchList, WatchHistory, UserProfile
from .serializers import (
    MovieSerializer,
    RegisterSerializer,
    WatchListSerializer,
    WatchHistorySerializer,
    UserSerializer
)


class MovieViewSet(ModelViewSet):
    queryset = Movie.objects.all()
    serializer_class = MovieSerializer


@api_view(['POST'])
@permission_classes([AllowAny])
def register_view(request):
    serializer = RegisterSerializer(data=request.data)
    if serializer.is_valid():
        user = serializer.save()
        UserProfile.objects.get_or_create(user=user)
        token, created = Token.objects.get_or_create(user=user)
        return Response({
            'token': token.key,
            'username': user.username,
            'email': user.email
        })
    return Response(serializer.errors, status=400)


@api_view(['POST'])
@permission_classes([AllowAny])
def login_view(request):
    email = request.data.get('email')
    password = request.data.get('password')

    try:
        user_obj = User.objects.get(email=email)
        username = user_obj.username
    except User.DoesNotExist:
        return Response({'error': 'Invalid email or password'}, status=400)

    user = authenticate(username=username, password=password)

    if user:
        if not user.is_active:
            return Response({'error': 'Your account is blocked'}, status=403)

        token, created = Token.objects.get_or_create(user=user)
        return Response({
            'token': token.key,
            'username': user.username,
            'email': user.email
        })

    return Response({'error': 'Invalid email or password'}, status=400)


@api_view(['POST'])
@authentication_classes([TokenAuthentication])
@permission_classes([IsAuthenticated])
def change_password_view(request):
    old_password = request.data.get('old_password')
    new_password = request.data.get('new_password')

    user = request.user

    if not user.check_password(old_password):
        return Response({'error': 'Old password is incorrect'}, status=400)

    user.set_password(new_password)
    user.save()

    token, created = Token.objects.get_or_create(user=user)

    return Response({
        'message': 'Password changed successfully',
        'token': token.key
    })


@api_view(['GET'])
@authentication_classes([TokenAuthentication])
@permission_classes([IsAuthenticated])
def watchlist_view(request):
    items = WatchList.objects.filter(user=request.user)
    serializer = WatchListSerializer(items, many=True)
    return Response(serializer.data)


@api_view(['POST'])
@authentication_classes([TokenAuthentication])
@permission_classes([IsAuthenticated])
def toggle_watchlist_view(request, movie_id):
    try:
        movie = Movie.objects.get(id=movie_id)
    except Movie.DoesNotExist:
        return Response({'error': 'Movie not found'}, status=404)

    item = WatchList.objects.filter(user=request.user, movie=movie).first()

    if item:
        item.delete()
        return Response({'message': 'Removed from watchlist'})
    else:
        WatchList.objects.create(user=request.user, movie=movie)
        return Response({'message': 'Added to watchlist'})


@api_view(['GET'])
@authentication_classes([TokenAuthentication])
@permission_classes([IsAuthenticated])
def history_view(request):
    items = WatchHistory.objects.filter(user=request.user).order_by('-watched_at')
    serializer = WatchHistorySerializer(items, many=True)
    return Response(serializer.data)


@api_view(['POST'])
@authentication_classes([TokenAuthentication])
@permission_classes([IsAuthenticated])
def add_history_view(request, movie_id):
    try:
        movie = Movie.objects.get(id=movie_id)
    except Movie.DoesNotExist:
        return Response({'error': 'Movie not found'}, status=404)

    already_exists = WatchHistory.objects.filter(
        user=request.user,
        movie=movie
    ).exists()

    if not already_exists:
        WatchHistory.objects.create(user=request.user, movie=movie)

    return Response({'message': 'History added'})


@api_view(['GET'])
def all_users_view(request):
    users = User.objects.all()
    serializer = UserSerializer(users, many=True)
    return Response(serializer.data)


@api_view(['POST'])
def block_user_view(request, user_id):
    try:
        user = User.objects.get(id=user_id)
        user.is_active = False
        user.save()

        profile, created = UserProfile.objects.get_or_create(user=user)
        profile.is_blocked = True
        profile.save()

        return Response({'message': 'User blocked successfully'})
    except User.DoesNotExist:
        return Response({'error': 'User not found'}, status=404)


@api_view(['POST'])
def unblock_user_view(request, user_id):
    try:
        user = User.objects.get(id=user_id)
        user.is_active = True
        user.save()

        profile, created = UserProfile.objects.get_or_create(user=user)
        profile.is_blocked = False
        profile.save()

        return Response({'message': 'User unblocked successfully'})
    except User.DoesNotExist:
        return Response({'error': 'User not found'}, status=404)


@api_view(['GET'])
def user_history_view(request, user_id):
    history = WatchHistory.objects.filter(user_id=user_id).order_by('-watched_at')
    serializer = WatchHistorySerializer(history, many=True)
    return Response(serializer.data)


@api_view(['GET'])
def movie_report_view(request):
    report = (
        WatchHistory.objects
        .values('movie__title')
        .annotate(total_views=Count('movie'))
        .order_by('-total_views')
    )
    return Response(report)