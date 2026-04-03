from django.contrib import admin
from .models import Movie, WatchList, WatchHistory, UserProfile

admin.site.register(Movie)
admin.site.register(WatchList)
admin.site.register(WatchHistory)
admin.site.register(UserProfile)