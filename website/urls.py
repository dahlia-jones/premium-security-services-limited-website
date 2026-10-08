from django.urls import path

from . import views


app_name = "website"

urlpatterns = [
    path("", views.home, name="home"),
    path("about/", views.about, name="about"),
    path("our_story/", views.our_story, name="our_story"),
    path("mission_and_vision/", views.our_story, name="mission_and_vision"),
    path("executive_team/", views.our_story, name="executive_team"),
    path("services/", views.services, name="services"),
    path("careers/", views.careers, name="careers"),
    path("contact/", views.contact, name="contact"),
    path("privacy/", views.privacy, name="privacy"),] 