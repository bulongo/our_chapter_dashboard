from django.shortcuts import render

def themes_partial(request):
    return render(request,"settings-components/themes.html")

def languages_partial(request):
    return render(request,"settings-components/languages.html")
