export type Material = {title:string; format:'PDF'|'PPT'|'VIDEO'; url:string; pages?:number};
export type Course = {slug:string; title:string; category:'humanities'|'languages'; description:string; symbol:string; color:string; materials:Material[]};
export const categories = [{slug:'humanities',title:'Нийгэм, хүмүүнлэг',description:'Хүн, нийгэм, харилцааг олон талаас нь танин мэдье.',number:'01'},{slug:'languages',title:'Хэл',description:'Шинэ хэлээр шинэ ертөнцтэй танилцъя.',number:'02'}] as const;
export const courses:Course[] = [
{slug:'society',title:'Нийгэм, нийгмийн ажил',category:'humanities',description:'Нийгмийн амьдрал, хүний оролцоо, нийгмийн ажлын үндсэн ойлголтууд.',symbol:'◎',color:'sage',materials:[{title:'Нийгэм хичээл',format:'PDF',url:'/materials/society.pdf',pages:24}]},
{slug:'psychology',title:'Сэтгэл судлал',category:'humanities',description:'Хүний сэтгэл, зан үйл, өөрийгөө болон бусдыг ойлгох эхлэл.',symbol:'✳',color:'peach',materials:[{title:'Сэтгэл судлал',format:'PDF',url:'/materials/psychology.pdf',pages:10}]},
{slug:'public-relations',title:'Олон нийтийн харилцаа',category:'humanities',description:'Харилцаа, ойлголцол, олон нийттэй холбогдох арга барил.',symbol:'↗',color:'lilac',materials:[]},
{slug:'tourism',title:'Аялал жуулчлал',category:'humanities',description:'Аяллын ертөнц, соёлын олон янз байдал, шинэ боломжууд.',symbol:'✺',color:'sand',materials:[]},
{slug:'korean',title:'Солонгос хэл',category:'languages',description:'Солонгос хэл, бичиг, соёлтой танилцах суралцах аялал.',symbol:'한',color:'blue',materials:[]}
];
