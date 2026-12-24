from django.shortcuts import render
from django.http import HttpResponse

def index(request):
    return render(request,"home.html")

def planning(request,page_name=""):
    if(page_name):
        return render(request,page_name + ".html")
    return render(request,"planning.html")

def extras(request):
    return render(request,"extras.html")

def settings(request):
    return render(request,"settings.html")
