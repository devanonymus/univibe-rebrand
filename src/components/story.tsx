import Image from 'next/image';
import {Action,Eyebrow} from './ui';
import stories from '@/content/stories.json';

type StoryData = {
  photo:string; alt:string; variant:string; label:string; title:string;
  paragraphs:string[]; detail?:string[];
};
export const storyFor=(slug:string):StoryData=>(stories as Record<string,StoryData>)[slug];
export function Photo({photo,alt,eager=false}:{photo:string;alt:string;eager?:boolean}){
  if(!photo) return null;
  return <figure className="story-picture"><Image unoptimized loading={eager?'eager':'lazy'}
    src={'/images/storie/'+photo} alt={alt} width={1200} height={900}/></figure>;
}
export function Story({slug,children}:{slug:string;children?:React.ReactNode}){
  const story=storyFor(slug);
  if(!story)return null;
  return <section className={'container story-row'+story.variant}>
    {!children&&<Photo {...story}/>}
    <div className="story-words">
      <Eyebrow>{story.label}</Eyebrow><h2>{story.title}</h2>
      {story.paragraphs.map(p=><p key={p}>{p}</p>)}
      {slug==='index'&&<Action href="/soluzioni/digital-engineering" variant="text">Scopri il software su misura</Action>}
    </div>{children}
  </section>;
}
