"use client";
import Image from "next/image";
import { sectionId } from "@/lib/site-sections";
import {useEffect,useState} from "react";
import type {Locale} from "@/app/i18n-config";
import type {YouTubeContent,YouTubeVideo,YouTubeCategory} from "@/lib/youtube";
import {getMessages} from "./messages";
import {useSitePreferences} from "./SitePreferences";
import Modal from "./Modal";
import Icon from "./Icon";
type Selection={video:YouTubeVideo}|{playlist:true};
function mergeLiveContent(current:YouTubeContent,latest:YouTubeContent):YouTubeContent{
 if(!current.channelId||current.channelId!==latest.channelId)return latest;
 const byId=new Map<string,YouTubeVideo>();
 for(const video of [...latest.videos,...current.videos])if(!byId.has(video.id))byId.set(video.id,video);
 const videos:YouTubeVideo[]=[];
 byId.forEach(video=>videos.push(video));
 const recentVideos=videos.sort((a,b)=>Date.parse(b.publishedAt)-Date.parse(a.publishedAt)).slice(0,15);
 return {...latest,videos:recentVideos};
}
function hasVideoPublishedToday(videos:YouTubeVideo[],now=new Date()):boolean{
 const latestPublishedAt=videos.reduce((latest,video)=>{
  const publishedAt=Date.parse(video.publishedAt);
  return Number.isFinite(publishedAt)?Math.max(latest,publishedAt):latest;
 },Number.NEGATIVE_INFINITY);
 return Number.isFinite(latestPublishedAt)&&new Date(latestPublishedAt).toDateString()===now.toDateString();
}
export default function VideoGallery({locale,content:initialContent,archive=false}:{locale:Locale;content:YouTubeContent;archive?:boolean}){
 const m=getMessages(locale),preferences=useSitePreferences();
 const [content,setContent]=useState(initialContent);
 useEffect(()=>{if(hasVideoPublishedToday(initialContent.videos))return;let active=true;const controller=new AbortController();const loadVideos=async()=>{try{const response=await fetch("/api/youtube-videos",{headers:{Accept:"application/json"},cache:"no-store",signal:controller.signal});if(!response.ok)return;const next=await response.json() as YouTubeContent;if(active&&Array.isArray(next.videos)&&next.videos.length<=15)setContent(current=>mergeLiveContent(current,next));}catch{/* Keep the last rendered channel data when loading is unavailable. */}};void loadVideos();return()=>{active=false;controller.abort();};},[initialContent.videos]);
 const [filter,setFilter]=useState<"all"|YouTubeCategory>("all"),[selection,setSelection]=useState<Selection|null>(null);
 const categories:YouTubeCategory[]=["ia","programacion","agentes","arquitectura","herramientas","otros"];
 const matchingVideos=content.videos.filter(v=>filter==="all"||v.category===filter);
 const visible=archive?matchingVideos:matchingVideos.slice(0,3);
 const video=selection&&"video" in selection?selection.video:null;
 const title=video?.title||m.latest;
 const embed=video?`https://www.youtube-nocookie.com/embed/${video.id}?hl=${locale}&cc_lang_pref=${locale}&rel=0`:`https://www.youtube-nocookie.com/embed/videoseries?list=${content.uploadsPlaylistId||""}&hl=${locale}&cc_lang_pref=${locale}&rel=0`;
 const direct=video?`https://www.youtube.com/watch?v=${video.id}`:content.uploadsPlaylistId?`https://www.youtube.com/playlist?list=${content.uploadsPlaylistId}`:content.channelUrl;
 const date=(value:string)=>{const d=new Date(value);return Number.isNaN(d.getTime())?"":new Intl.DateTimeFormat(locale,{year:"numeric",month:"short",day:"numeric"}).format(d);};
 return <section className="wrap content-section" id={sectionId(locale, "content")} aria-labelledby="content-title"><div className="section-heading"><h2 className="section-title" id="content-title"><Icon name="play"/>{m.content}</h2><p className="section-intro">{m.contentIntro}</p>{archive&&content.channelUrl&&<a className="text-link" href={content.channelUrl} target="_blank" rel="noopener noreferrer">{m.allVideos}<Icon name="arrow"/></a>}</div>
  {content.videos.length>0&&<>{archive&&<div className="filters" role="group" aria-label={m.filters}>{(["all",...categories.filter(c=>content.videos.some(v=>v.category===c))] as const).map(category=><button key={category} className="filter" aria-pressed={filter===category} onClick={()=>setFilter(category)}>{m.categories[category]}</button>)}</div>}<p className="sr-only" role="status">{m.videosAvailable}: {visible.length}</p><div className="cards">{visible.map(v=><article className="topic-card" key={v.id}><button className="video-open" aria-label={`${m.watch}: ${v.title}`} data-analytics-event="video_open" data-video-id={v.id} data-video-category={v.category} onClick={()=>setSelection({video:v})}><div className="thumbnail video-thumbnail">{preferences.externalMedia?<Image src={v.thumbnailUrl} alt="" width={480} height={360} loading="lazy"/>:<div className="video-art"><Image src="/rebranding/favicon-brand.webp" alt="" width={85} height={85}/><span>YouTube</span></div>}<span className="video-play"><Icon name="play"/></span></div><div className="video-caption"><h3>{v.title}</h3><time dateTime={v.publishedAt}>{m.published} {date(v.publishedAt)}</time><span className="text-link">{m.watch}<Icon name="arrow"/></span></div></button></article>)}</div>{visible.length===0&&<p className="empty-state">{m.noMatches}</p>}{!archive&&content.videos.length>3&&<div className="content-more"><a className="text-link" href={`/${locale}/${locale==="es"?"contenido":"content"}/`}>{m.allVideos}<Icon name="arrow"/></a></div>}</>}
  {content.videos.length===0&&<div className="empty-state"><Icon name="play"/><p>{content.status==="unavailable"?m.unavailable:m.noVideos}</p>{content.channelUrl&&<a className="text-link" href={content.channelUrl} target="_blank" rel="noopener noreferrer">{m.allVideos}<Icon name="arrow"/></a>}</div>}
  {archive&&content.uploadsPlaylistId&&<div className="channel-latest"><div><h3>{m.latest}</h3><p>{m.latestIntro}</p></div><button className="button button-outline" onClick={()=>setSelection({playlist:true})}><Icon name="play"/>{m.watchLatest}</button></div>}
  <Modal id="video-dialog" open={!!selection} onClose={()=>setSelection(null)} labelledBy="video-dialog-title" className="topic-dialog video-dialog"><button className="dialog-close" onClick={()=>setSelection(null)} aria-label={m.closeVideo}><Icon name="close"/></button><h2 id="video-dialog-title">{title}</h2>{selection&&preferences.externalMedia?<iframe className="youtube-player" src={embed} title={title} allow="encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin"/>:selection?<div className="video-permission"><Icon name="play"/><h3>{m.videoPrivacyTitle}</h3><p>{m.videoPrivacy}</p><button className="button button-primary" onClick={preferences.allowExternalMedia}>{m.allowVideo}</button></div>:null}{selection&&direct&&<p className="video-fallback"><a className="text-link" href={direct} target="_blank" rel="noopener noreferrer">{m.openYoutube}<Icon name="arrow"/></a><span>{m.videoUnavailable}</span></p>}</Modal>
 </section>;
}
