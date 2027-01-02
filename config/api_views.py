from django.shortcuts import render
from django.http import JsonResponse

def get_themes_data(request):
    data = {
            "settings_title": "theme",
            "themes": {
                    "plum": "color scheme here"
                }
            }
    return  JsonResponse(data)
