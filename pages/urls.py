from django.urls import path
from . import views

urlpatterns = [
    path("",views.index,name="home"),
    path("planning/",views.planning,name="planning"),
    path("extras/",views.extras,name="extras"),
    path("settings/",views.settings,name="settings"),
]
