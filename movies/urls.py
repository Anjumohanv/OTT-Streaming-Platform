from django.urls import path
from rest_framework.routers import DefaultRouter
from .views import (
    MovieViewSet,
    register_view,
    login_view,
    change_password_view,
    watchlist_view,
    toggle_watchlist_view,
    history_view,
    add_history_view,
    all_users_view,
    block_user_view,
    unblock_user_view,
    user_history_view,
    movie_report_view,
)

router = DefaultRouter()
router.register(r'movies', MovieViewSet)

urlpatterns = router.urls + [
    path('register/', register_view),
    path('login/', login_view),
    path('change-password/', change_password_view),

    path('watchlist/', watchlist_view),
    path('watchlist/toggle/<int:movie_id>/', toggle_watchlist_view),

    path('history/', history_view),
    path('history/add/<int:movie_id>/', add_history_view),

    path('users/', all_users_view),
    path('users/<int:user_id>/block/', block_user_view),
    path('users/<int:user_id>/unblock/', unblock_user_view),
    path('users/<int:user_id>/history/', user_history_view),

    path('reports/movies/', movie_report_view),
]