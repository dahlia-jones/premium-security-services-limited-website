from django.shortcuts import render


# Create your views here.

def home(request): 
    return render(request, "website/home.html")

def about(request): 
    return render(request, "website/about.html")

def services(request): 
    return render(request, "website/services.html")

def contact(request): 
    return render(request, "website/contact.html")

def careers(request): 
    return render(request, "website/careers.html")

def privacy(request): 
    return render(request, "website/privacy.html")

