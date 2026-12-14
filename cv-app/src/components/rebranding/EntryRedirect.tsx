"use client";
import {useEffect} from "react";
import {i18n} from "@/app/i18n-config";
export default function EntryRedirect(){useEffect(()=>{const preferred=navigator.languages?.map(language=>language.toLowerCase().split("-")[0]).find(language=>i18n.locales.includes(language as "en"|"es"))||i18n.defaultLocale;window.location.replace(`/${preferred}/`);},[]);return null;}
