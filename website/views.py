from django.shortcuts import render


# Create your views here.

def home(request): 
    return render(request, "website/home.html")

def about(request): 
    return render(request, "website/about.html")

def our_story(request): 
    return render(request, "website/our_story.html")

def mission_and_vision(request): 
    return render(request, "website/mission_and_vision.html")

def executive_team(request): 
    return render(request, "website/executive_team.html")

def services(request): 
    return render(request, "website/services.html")

def contact(request): 
    return render(request, "website/contact.html")

def careers(request): 
    return render(request, "website/careers.html")

def privacy(request): 
    return render(request, "website/privacy.html")

