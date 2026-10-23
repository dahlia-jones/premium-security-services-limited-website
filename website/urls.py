
from django.urls import path

from . import views


app_name = "website"

urlpatterns = [

    # Home
    path("", views.home, name="home"),

    # About Us
    path("about/", views.about, name="about"),
    
    path(
        "executive_team/",
        views.executive_team,
        name="executive_team"
    ),

    # Services
    path("services/", views.services, name="services"),

    # Careers
    path("careers/", views.careers, name="careers"),

    #News
    path("blog/", views.blog, name="blog"),

    # Contact Us
    path("contact/", views.contact, name="contact"),

    # Privacy Notice
    path("privacy/", views.privacy, name="privacy"),

    #Search Bar 
    path("search/", views.search, name="search"),

]
