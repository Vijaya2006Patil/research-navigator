import fs from "node:fs/promises";
import path from "node:path";
import { Presentation, PresentationFile } from "file:///C:/Program Files/WindowsApps/OpenAI.CodexPrimaryRuntime.v26-1210-742-0_26.1210.742.0_x64__3k8sg7r9htsxt/dependencies/node/node_modules/@oai/artifact-tool/dist/artifact_tool.mjs";
import { resolvePresentationFont } from "file:///C:/Users/dell/.codex/plugins/cache/openai-primary-runtime/presentations/26.1210.11222/skills/presentations/container_tools/artifact_tool_utils.mjs";
import { defineLayoutSlot, fillLayoutSlot, addSlideNumber } from "file:///C:/Users/dell/.codex/plugins/cache/openai-primary-runtime/presentations/26.1210.11222/skills/presentations/container_tools/native_layout_slots.mjs";

const W=960,H=540,OUT=path.resolve("deliverables/Research_Navigator_Mini_Project.pptx"),DRAFT=path.resolve(".presentation-draft");
const C={bg:"#040B1F",panel:"#07183A",panel2:"#0B2350",blue:"#087CFF",cyan:"#00C8F8",white:"#F5F8FF",muted:"#C5D4F0",line:"#225AAB",pale:"#E0EAFF",green:"#50E3B1",amber:"#FFC86B",red:"#FF8192",violet:"#753BFF"};
const font=resolvePresentationFont();
const deck=Presentation.create({slideSize:{width:W,height:H}});
deck.theme.colorScheme={name:"Research Navigator Night",themeColors:{accent1:C.blue,accent2:C.cyan,accent3:C.green,accent4:C.amber,accent5:"#7F8CFF",accent6:C.red,bg1:C.bg,bg2:C.panel,tx1:C.white,tx2:C.muted,dk1:"#000000",dk2:C.bg,lt1:"#FFFFFF",lt2:C.pale,hlink:C.cyan,folHlink:"#B5A2FF"}};
const master=deck.masters.add("Research Navigator Body Master"),layout=deck.layouts.add("Research Navigator Content"); layout.setParentLayoutId(master.id);
const titleSlot=defineLayoutSlot(layout,{name:"Slide title",type:"title",index:0,position:{left:56,top:36,width:848,height:44},style:{typeface:font,fontSize:"24pt",bold:true,color:C.white,verticalAlignment:"middle",insets:0,autoFit:"shrinkText"}});
const subSlot=defineLayoutSlot(layout,{name:"Slide subtitle",type:"subtitle",index:1,position:{left:56,top:77,width:848,height:30},style:{typeface:font,fontSize:"13pt",color:C.muted,verticalAlignment:"top",insets:0,autoFit:"shrinkText"}});
master.shapes.add({geometry:"rect",name:"Top accent",position:{left:56,top:22,width:72,height:4},fill:C.cyan,line:{style:"solid",fill:"none",width:0}});
master.shapes.add({geometry:"rect",name:"Footer rule",position:{left:56,top:508,width:848,height:1},fill:C.line,line:{style:"solid",fill:"none",width:0}});
const foot=master.shapes.add({geometry:"textbox",name:"Deck label",position:{left:56,top:513,width:420,height:20},fill:"none",line:{style:"solid",fill:"none",width:0}}); foot.text="RESEARCH NAVIGATOR  /  MINI PROJECT"; foot.text.style={typeface:font,fontSize:"9pt",bold:true,color:"#7790B5",insets:0,verticalAlignment:"middle"};
addSlideNumber(master,{position:{left:844,top:512,width:60,height:22},style:{typeface:font,fontSize:"10pt",bold:true,color:C.cyan,alignment:"right",verticalAlignment:"middle",insets:0}});

function rect(s,n,x,y,w,h,fill,stroke="none",sw=0){return s.shapes.add({geometry:"rect",name:n,position:{left:x,top:y,width:w,height:h},fill,line:{style:"solid",fill:stroke,width:sw}})}
function box(s,n,x,y,w,h,fill=C.panel,stroke=C.line,r=16){return s.shapes.add({geometry:"roundRect",name:n,position:{left:x,top:y,width:w,height:h},fill,line:{style:"solid",fill:stroke,width:1},borderRadius:r})}
function text(s,n,t,x,y,w,h,o={}){let z=s.shapes.add({geometry:"textbox",name:n,position:{left:x,top:y,width:w,height:h},fill:"none",line:{style:"solid",fill:"none",width:0}});z.text=t;z.text.style={typeface:font,fontSize:o.size||"16pt",bold:!!o.bold,color:o.color||C.white,alignment:o.align||"left",verticalAlignment:o.valign||"top",insets:o.insets??0,autoFit:"shrinkText",wrap:"square"};return z}
function circ(s,n,x,y,d,fill="none",stroke=C.line,sw=1){return s.shapes.add({geometry:"ellipse",name:n,position:{left:x,top:y,width:d,height:d},fill,line:{style:"solid",fill:stroke,width:sw}})}
function rule(s,n,x,y,w,color=C.line,h=2){return rect(s,n,x,y,w,h,color)}
function connector(s,n,x1,y1,x2,y2,color=C.line,width=1.5){return s.shapes.add({geometry:"line",name:n,position:{left:Math.min(x1,x2),top:Math.min(y1,y2),width:Math.max(1,Math.abs(x2-x1)),height:Math.max(1,Math.abs(y2-y1)),horizontalFlip:x2<x1,verticalFlip:y2<y1},fill:"none",line:{style:"solid",fill:color,width}})}
function bullet(s,n,t,x,y,w,o={}){circ(s,n+" marker",x,y+9,8,o.marker||C.cyan,"none",0);text(s,n,t,x+20,y,w-20,o.h||48,{size:o.size||"15pt",color:o.color||C.pale})}
function tag(s,n,t,x,y,w,color=C.cyan){box(s,n,x,y,w,28,"#10345D","#1B4E7E",14);text(s,n+" label",t,x+6,y+3,w-12,22,{size:"10pt",bold:true,color,align:"center",valign:"middle"})}
function arrow(s,n,x,y,w=38,h=20,fill=C.blue){s.shapes.add({geometry:"rightArrow",name:n,position:{left:x,top:y,width:w,height:h},fill,line:{style:"solid",fill:"none",width:0}})}
function card(s,n,title,body,x,y,w,h,color=C.blue){box(s,n,x,y,w,h,C.panel,C.line,16);rect(s,n+" accent",x,y,5,h,color);text(s,n+" title",title,x+20,y+16,w-38,29,{size:"16pt",bold:true});text(s,n+" body",body,x+20,y+53,w-40,h-63,{size:"13pt",color:C.muted})}
function body(title,subtitle){const s=deck.slides.add({layoutId:layout.id});s.background.fill=C.bg;fillLayoutSlot(s,titleSlot,title);fillLayoutSlot(s,subSlot,subtitle);s.shapes.add({geometry:"rect",name:"Left blue edge",position:{left:0,top:0,width:10,height:540},fill:C.blue,line:{style:"solid",fill:"none",width:0}});s.shapes.add({geometry:"rect",name:"Top cyan accent",position:{left:56,top:21,width:70,height:4},fill:C.cyan,line:{style:"solid",fill:"none",width:0}});s.shapes.add({geometry:"ellipse",name:"Violet glow",position:{left:886,top:16,width:54,height:54},fill:"#241757",line:{style:"solid",fill:"none",width:0}});s.shapes.add({geometry:"ellipse",name:"Glow inner",position:{left:905,top:34,width:18,height:18},fill:C.violet,line:{style:"solid",fill:"none",width:0}});return s}
function notes(s,t){s.speakerNotes.text=t}

// Cover: original editable research constellation artwork.
{
 const s=deck.slides.add();s.background.fill=C.bg;rect(s,"Cover edge",0,0,14,H,C.blue);
 circ(s,"Orbit outer",827,91,390,"none","#1A4E89",2);circ(s,"Orbit middle",873,137,298,"none","#246BAA",2);circ(s,"Orbit center",920,184,204,"#0B2A56",C.cyan,2);
 const pts=[[842,166],[990,112],[1153,207],[1130,399],[970,466],[810,348],[1040,300],[910,267],[1084,153]];
 [[0,1],[1,8],[8,2],[2,3],[3,4],[4,5],[5,0],[0,7],[7,6],[6,2],[6,4],[6,8]].forEach((e,i)=>connector(s,"Orbit link "+i,pts[e[0]][0],pts[e[0]][1],pts[e[1]][0],pts[e[1]][1],"#287CCB",1.5));
 pts.forEach((p,i)=>circ(s,"Research node "+i,p[0]-5,p[1]-5,i%3===0?13:9,i%3===0?C.cyan:C.blue,"none",0));
 box(s,"Book icon",950,243,145,107,"#123D78",C.cyan,16);rule(s,"Book spine",1021,259,2,"#8BDFFF",72);[275,289,303].forEach((y,i)=>{rule(s,"Book left line "+i,973,y,37,"#D9F4FF",2);rule(s,"Book right line "+i,1033,y,38,"#D9F4FF",2)});tag(s,"Book badge","AI + OPEN RESEARCH",955,362,136);
 text(s,"Cover eyebrow","STUDENT RESEARCH GUIDANCE PLATFORM",76,86,640,28,{size:"12pt",bold:true,color:C.cyan});
 text(s,"Cover title","Research Navigator:\nAn AI Platform for Research\nPlanning, Learning, and\nPaper Discovery using NLP",72,145,700,166,{size:"23pt",bold:true});
 text(s,"Cover subtitle","A guided path from research idea\nto a clear, actionable plan",77,329,620,78,{size:"22pt",color:C.pale});rule(s,"Cover marker",78,435,64,C.cyan,4);
 text(s,"Team label","PROJECT TEAM",77,467,280,24,{size:"10pt",bold:true,color:C.cyan});
 text(s,"Team members","Vijaya Patil, Rohini Ambalajeri\nManjunath Jalikatti, Vishwanath Hiremath",77,500,595,56,{size:"15pt",color:C.muted});
 text(s,"Cover footer","MINI PROJECT PRESENTATION",78,646,500,24,{size:"10pt",bold:true,color:"#7892B8"});
 notes(s,"Project overview and team names from the Research Navigator project context. Original editable vector artwork created for this presentation.");
}
// 1 Introduction
{
 const s=body("Introduction","Research Navigator brings the core student research workflow into one web application");
 card(s,"Learn card","Learn and explore","Level-based explanations and focused topic ideas help students begin with a manageable question.",76,200,345,164,C.cyan);
 card(s,"Plan card","Plan the work","A student’s field, idea, problem, level, goal, and time shape a phased research roadmap.",444,200,345,164,C.blue);
 card(s,"Papers card","Find and review papers","OpenAlex search returns papers. Students can compare selected abstracts for possible gaps.",812,200,392,164,C.green);
 text(s,"Stack label","IMPLEMENTED STACK",78,399,300,24,{size:"11pt",bold:true,color:C.cyan});
 [["React + Vite","Student-facing interface"],["Flask REST API","Application services"],["Gemini + OpenAlex","AI guidance and scholarly metadata"],["MongoDB / SQLite","Accounts and saved plans"]].forEach((a,i)=>{let x=76+i*282;box(s,"Stack "+i,x,439,264,118,C.panel2,C.line,14);text(s,"Stack title "+i,a[0],x+16,455,232,26,{size:"14pt",bold:true});text(s,"Stack detail "+i,a[1],x+16,492,232,47,{size:"12pt",color:C.muted})});
 notes(s,"Project architecture and pages summarized from README.md, frontend/src/App.jsx, and backend/app.py.");
}
// 2 Problem statement
{
 const s=body("Problem Statement","New researchers need practical guidance to move from a broad interest to a workable project");
 box(s,"Problem statement panel",76,201,1128,125,"#102B53","#2865A8",20);
 text(s,"Problem statement text","Students can struggle to connect research basics, topic selection, paper discovery, and project planning. Using disconnected tools can make it harder to keep a focused question and a realistic sequence of work.",103,223,1067,79,{size:"19pt",bold:true,valign:"middle"});
 text(s,"Problem scope heading","WHAT THE PROJECT SETS OUT TO ADDRESS",78,361,650,28,{size:"11pt",bold:true,color:C.cyan});
 ["A clear starting point for students with different experience levels.","Ideas shaped by a student’s field and interests.","A plan that reflects the problem, final goal, and available time.","One workspace for paper search, saved plans, and follow-up questions."].forEach((v,i)=>bullet(s,"Problem point "+i,v,91,405+i*52,1050,{h:42,size:"15pt"}));
 tag(s,"Problem caveat","PROJECT MOTIVATION, NOT A MEASURED USER STUDY",78,632,400,C.muted);notes(s,"This problem describes product motivation inferred from implemented features. The repository reports no formal user-needs survey or usability study.");
}
// 3 Abstract
{
 const s=body("Abstract","A web assistant combines learning resources, AI guidance, paper discovery, and saved planning");
 box(s,"Abstract copy panel",76,201,722,390,C.panel,C.line,18);
 text(s,"Abstract body","Research Navigator is a student-focused web application for organizing early research work. Students can learn research concepts, request topic ideas, search scholarly works, generate a personalized roadmap, ask an AI assistant, and save or export plans.\n\nA React and Vite client communicates with a Flask REST API. Gemini supports conversational guidance and generated content. OpenAlex supplies searchable scholarly metadata. MongoDB stores accounts and plans when available, with SQLite used as a fallback.\n\nThe application supports planning. AI suggestions and possible research gaps need checking against original papers and supervisor guidance.",101,226,670,344,{size:"15pt",color:C.pale});
 box(s,"Abstract outcome",831,201,373,390,"#0D2B54","#1B5592",18);text(s,"Outcome label","CORE OUTCOME",860,230,300,24,{size:"11pt",bold:true,color:C.cyan});
 text(s,"Outcome title","One student workspace\nfor the early research journey",860,271,312,91,{size:"22pt",bold:true});rule(s,"Outcome divider",860,391,308,C.line,2);
 ["AI-guided learning and planning","Open scholarly paper search","Saved plans and PDF export"].forEach((v,i)=>bullet(s,"Outcome "+i,v,864,422+i*48,290,{h:38,size:"12pt"}));
 notes(s,"Summary based on README.md and current frontend/backend features. AI and novelty limitations are based on the use of generative models and external paper records.");
}
// 4 Literature survey
{
 const s=body("Literature Survey","Prior work supports structured reviews and open scholarly indexes, while highlighting the need for human judgement");
 const refs=[
  [76,"REVIEW METHOD · 2004","Kitchenham","Systematic reviews use planned search, selection, analysis, and reporting steps. A transparent process helps readers understand how evidence was gathered.",C.cyan],
  [465,"OPEN INDEX · 2022","Priem, Piwowar & Orr","OpenAlex describes a freely available scholarly knowledge graph and API for discovering works and their relationships.",C.blue],
  [854,"HUMAN AND AI STUDY · CHI 2024","Wang et al.","A study with early-stage scholars examined LLM use for paper understanding and literature review, underscoring task and user context.",C.green]
 ];
 refs.forEach((r,i)=>{box(s,"Literature card "+i,r[0],204,350,300,C.panel,C.line,17);tag(s,"Literature tag "+i,r[1],r[0]+18,223,314,r[4]);text(s,"Literature author "+i,r[2],r[0]+22,270,306,36,{size:"17pt",bold:true});text(s,"Literature summary "+i,r[3],r[0]+22,319,306,157,{size:"14pt",color:C.pale})});
 box(s,"Literature synthesis panel",76,529,1128,91,"#102B53","#2865A8",15);text(s,"Literature synthesis","Project implication: pair searchable records with structured planning, and present AI outputs as suggestions students must verify.",99,550,1080,48,{size:"16pt",bold:true,valign:"middle"});
 notes(s,"References: Barbara Kitchenham, Procedures for Performing Systematic Reviews, Keele University Technical Report TR/SE-0401 (2004), https://cs.pomona.edu/classes/cs190/archive/sp2023/Kitchenham-2004-Systematicreviewsv4.pdf. Jason Priem, Heather Piwowar, and Richard Orr, OpenAlex: A fully-open index of scholarly works, authors, venues, institutions, and concepts (2022), https://arxiv.org/abs/2205.01833. Jiyao Wang et al., Evaluating Large Language Models on Academic Literature Understanding and Review: An Empirical Study among Early-stage Scholars, CHI 2024, https://doi.org/10.1145/3613904.3641917. These works inform context; none evaluates Research Navigator itself.");
}
// 5 Use case diagram
{
 const s=body("Use Case Diagram","The student uses the application. Gemini, OpenAlex, and the configured database support selected functions");
 box(s,"Application boundary",302,194,691,421,"#091A35","#2876C4",18);text(s,"Application boundary label","RESEARCH NAVIGATOR",328,205,420,24,{size:"11pt",bold:true,color:C.cyan});
 circ(s,"Student head",95,312,44,"none",C.pale,2);rule(s,"Student body",115,356,2,C.pale,72);rule(s,"Student arms",88,388,57,C.pale,2);rule(s,"Student leg left",95,425,31,C.pale,2);rule(s,"Student leg right",118,425,31,C.pale,2);text(s,"Student actor","STUDENT",74,468,88,23,{size:"11pt",bold:true,align:"center"});
 const uses=[["Learn by level",352,248],["Explore topic ideas",680,248],["Generate research plan",352,334],["Search papers",680,334],["Compare abstracts",352,420],["Save or export plan",680,420],["Ask AI assistant",516,508]];
 uses.forEach((u,i)=>{s.shapes.add({geometry:"ellipse",name:"Use case "+i,position:{left:u[1],top:u[2],width:250,height:56},fill:"#102A51",line:{style:"solid",fill:i%2?"#2775D1":C.cyan,width:1.3}});text(s,"Use case text "+i,u[0],u[1]+10,u[2]+13,230,29,{size:"12pt",bold:true,align:"center",valign:"middle"});connector(s,"Student link "+i,138,386,u[1],u[2]+28,"#426A9B",1)});
 [["Gemini API","AI outputs",1040,242,C.blue],["OpenAlex","Paper metadata",1040,357,C.cyan],["MongoDB / SQLite","Accounts and plans",1040,472,C.green]].forEach((a,i)=>{box(s,"External service "+i,a[2],a[3],164,76,C.panel2,a[4],14);text(s,"External title "+i,a[0],a[2]+8,a[3]+12,148,23,{size:"11pt",bold:true,color:a[4],align:"center"});text(s,"External function "+i,a[1],a[2]+8,a[3]+42,148,20,{size:"10pt",color:C.muted,align:"center"})});
 [[993,279,1040,280],[993,363,1040,394],[993,465,1040,510]].forEach((a,i)=>connector(s,"Integration link "+i,a[0],a[1],a[2],a[3],"#426A9B",1.5));
 text(s,"Use case note","Account creation and sign-in are also available. Paper results come from OpenAlex and are not stored as saved-plan records.",77,621,1120,35,{size:"11pt",color:C.muted});notes(s,"Use cases are mapped from current routes and API endpoints in frontend/src/App.jsx, frontend/src/pages, and backend/app.py. External services are integrations, not human actors.");
}
// 6 Flow diagram
{
 const s=body("Flow Diagram","Requests pass from the React interface through Flask to the relevant AI, paper, or storage service");
 const xs=[56,265,474,683],y=179,w=176,h=122,stages=[["01","Student input","Idea, question, or plan details"],["02","React + Vite","Validate form and call API"],["03","Flask REST API","Authenticate and route request"],["04","Service response","Render guidance or results"]];
 stages.forEach((a,i)=>{box(s,"Flow step "+i,xs[i],y,w,h,i===2?"#102D58":C.panel,i===2?"#2E85E8":C.line,16);circ(s,"Flow step number "+i,xs[i]+16,y+16,34,"#123866",C.cyan,1);text(s,"Flow number "+i,a[0],xs[i]+16,y+22,34,21,{size:"10pt",bold:true,color:C.cyan,align:"center",valign:"middle"});text(s,"Flow title "+i,a[1],xs[i]+16,y+62,w-32,27,{size:"14pt",bold:true});text(s,"Flow detail "+i,a[2],xs[i]+16,y+99,w-32,43,{size:"11pt",color:C.muted});if(i<3)arrow(s,"Flow arrow "+i,xs[i]+w+10,y+68,35,20)});
 text(s,"Route by heading","ROUTE BY FEATURE",79,432,290,24,{size:"11pt",bold:true,color:C.cyan});
 [["Gemini","Chat, explanations, topics, plans, comparison",77,C.blue],["OpenAlex","Scholarly work metadata",468,C.cyan],["MongoDB / SQLite","Accounts and saved plans",859,C.green]].forEach((a,i)=>{box(s,"Flow service "+i,a[2],475,344,102,C.panel2,C.line,15);circ(s,"Flow service dot "+i,a[2]+17,499,15,a[3],"none",0);text(s,"Flow service name "+i,a[0],a[2]+46,490,282,26,{size:"14pt",bold:true});text(s,"Flow service use "+i,a[1],a[2]+46,527,282,34,{size:"11pt",color:C.muted})});
 text(s,"Flow return","Flask returns JSON or a PDF. The interface presents results, errors, and loading states.",80,607,1085,35,{size:"13pt",color:C.pale});notes(s,"Flow based on frontend/src/api.js and backend/app.py. Gemini and OpenAlex are external HTTP APIs. MongoDB is selected when reachable at startup; otherwise SQLite stores accounts and plans.");
}
// 7 ER diagram
{
 const s=body("ER Diagram","Saved plans belong to an account or guest owner. Paper search results remain external");
 box(s,"Account entity",96,225,360,310,"#0E2345","#2D7BC9",16);rect(s,"Account header",96,225,360,52,"#12447D");text(s,"Account entity title","ACCOUNT / USER",120,238,300,28,{size:"15pt",bold:true});
 ["user_id  (primary key)","email  (unique)","password_hash","created_at"].forEach((v,i)=>{text(s,"Account field "+i,v,126,300+i*48,300,31,{size:"14pt",color:i===0?C.cyan:C.pale});if(i===0)rule(s,"Account pk underline",126,326,210,C.cyan,1)});
 box(s,"Saved plan entity",824,206,360,353,"#0E2345","#2D7BC9",16);rect(s,"Plan header",824,206,360,52,"#12447D");text(s,"Plan entity title","SAVED PLAN",849,219,300,28,{size:"15pt",bold:true});
 ["plan_id  (primary key)","owner_id  (foreign key)","created_at","title, domain, level","goal, duration, problem","plan  (JSON roadmap)"].forEach((v,i)=>{text(s,"Plan field "+i,v,854,280+i*42,300,29,{size:"12pt",color:i<2?C.cyan:C.pale});if(i===0)rule(s,"Plan pk underline",854,306,193,C.cyan,1);if(i===1)rule(s,"Plan fk underline",854,348,190,C.cyan,1)});
 connector(s,"ER relation left",456,374,607,374,C.cyan,2);connector(s,"ER relation right",653,374,824,374,C.cyan,2);circ(s,"Relation marker",606,354,46,"#103866",C.cyan,2);text(s,"Relation cardinality","1:N",608,365,42,24,{size:"11pt",bold:true,color:C.cyan,align:"center",valign:"middle"});text(s,"Relation one","1",473,345,30,20,{size:"12pt",bold:true,align:"center"});text(s,"Relation many","0..N",771,345,47,20,{size:"12pt",bold:true,align:"center"});
 box(s,"ER note",96,583,1088,69,"#102B53","#1E4E82",13);text(s,"ER note text","MongoDB collections or SQLite tables store accounts and plans. Owner IDs may also represent guest sessions. Search results come from OpenAlex and are not persisted as saved-plan records.",116,597,1048,43,{size:"11pt",color:C.pale,valign:"middle"});notes(s,"Entities derived from backend/app.py: MongoDB users/plans collections; SQLite accounts/plans tables; plan documents include owner ID, creation time, and serialized plan data. Guest plan ownership uses a guest identifier.");
}
// 8 Requirements
{
 const s=body("Hardware and Software Requirements","Cloud APIs handle AI and paper search, so the client does not need a dedicated GPU");
 box(s,"Client requirements",76,201,525,407,C.panel,C.line,17);tag(s,"Client requirements heading","CLIENT",99,220,160,C.cyan);
 ["Desktop, laptop, tablet, or smartphone","Current browser with JavaScript enabled","Internet connection for API-backed features","No local GPU required for Gemini calls"].forEach((v,i)=>bullet(s,"Client requirement "+i,v,104,278+i*64,458,{h:48,size:"14pt"}));
 box(s,"Server requirements",629,201,575,407,C.panel,C.line,17);tag(s,"Server requirements heading","DEVELOPMENT / SERVER",653,220,254,C.blue);
 ["Python 3.10+ and Flask for the API","Node.js 18+ for React and Vite","Gemini API key and internet access","MongoDB optional; SQLite fallback built in","Windows, macOS, or Linux"].forEach((v,i)=>bullet(s,"Server requirement "+i,v,658,275+i*56,512,{h:44,size:"13pt"}));
 text(s,"Requirements caveat","Server sizing depends on hosting and concurrent use. The project does not specify a measured hardware minimum.",78,626,1110,31,{size:"11pt",color:C.muted});notes(s,"Prerequisites from README.md include Python 3.10+, Node.js 18+, a Gemini API key, and optional MongoDB. Other client requirements describe ordinary web access; no benchmarked hardware sizing appears in the project.");
}
// 9 Technologies
{
 const s=body("Technologies Used","A client-server design connects the interface to AI, scholarly search, and persistence services");
 const tech=[["React 18","UI components and page state",C.cyan],["Vite","Frontend development and build",C.blue],["Python + Flask","REST API and application routes",C.green],["Google Gemini API","Chat, explanations, topics, plans, comparison",C.blue],["OpenAlex API","Scholarly work metadata and search",C.cyan],["MongoDB / SQLite","MongoDB when available, SQLite fallback",C.green],["ReportLab","Server-side PDF generation",C.amber],["HTTP-only sessions","Login and authenticated API access",C.cyan],["REST + JSON","Frontend and backend communication",C.blue]];
 tech.forEach((a,i)=>{let x=56+(i%3)*286,y=166+Math.floor(i/3)*98;box(s,"Tech card "+i,x,y,266,84,C.panel,C.line,15);circ(s,"Tech number circle "+i,x+14,y+14,34,"#123560",a[2],1.4);text(s,"Tech number "+i,String(i+1).padStart(2,"0"),x+14,y+21,34,18,{size:"10pt",bold:true,color:a[2],align:"center",valign:"middle"});text(s,"Tech name "+i,a[0],x+61,y+13,194,23,{size:"14pt",bold:true});text(s,"Tech explanation "+i,a[1],x+61,y+41,194,35,{size:"10.5pt",color:C.muted})});
 box(s,"Gemini config callout",76,603,1128,54,"#102B53","#1E4E82",12);text(s,"Gemini config","Gemini model is configured with GEMINI_MODEL. The backend code defaults to gemini-3.5-flash-lite.",94,615,1090,30,{size:"12pt",color:C.pale,valign:"middle"});notes(s,"Technology details from README.md, frontend/package.json, backend/requirements.txt, and backend/app.py. Gemini model default is configurable through the environment.");
}
// 10 Advantages and disadvantages
{
 const s=body("Advantages and Disadvantages","The app connects useful steps, while AI and external data dependencies call for care");
 box(s,"Advantages panel",76,204,545,406,"#0C2546","#236B9E",17);tag(s,"Advantages heading","ADVANTAGES",99,224,174,C.green);
 ["One workspace links learning, ideas, planning, and paper search.","Guidance adapts to beginner, intermediate, and advanced levels.","Plans can be saved and exported as PDFs.","OpenAlex records provide paper metadata and links.","Cloud AI avoids a GPU requirement on student devices."].forEach((v,i)=>bullet(s,"Advantage "+i,v,103,276+i*61,478,{h:49,size:"12.5pt",marker:C.green}));
 box(s,"Limitations panel",659,204,545,406,"#291D35","#70405C",17);tag(s,"Limitations heading","LIMITATIONS",682,224,174,"#FF8192");
 ["Generative answers can be inaccurate and need verification.","AI and paper search depend on network and service availability.","Paper coverage and abstract availability vary.","Possible gaps do not establish that a topic is novel.","No formal accuracy or usability evaluation is reported."].forEach((v,i)=>bullet(s,"Limitation "+i,v,686,276+i*61,478,{h:49,size:"12.5pt",marker:C.red}));
 notes(s,"Advantages reflect implemented features. Limitations follow from generative AI and external API dependencies. The project cautions that possible gaps need independent verification and does not report formal system evaluation.");
}
// 11 Future scope
{
 const s=body("Future Scope","Next steps can improve evidence quality, discovery controls, and student evaluation");
 const fut=[["Ground AI answers","Attach verified source passages and links to explanations.",C.cyan],["Expand discovery","Add year, access, field filters, and paginated search.",C.blue],["Evaluate with students","Measure task completion, clarity, accuracy, and usability.",C.green],["Improve planning support","Add milestone reminders and progress updates.",C.amber],["Strengthen accessibility","Test keyboard use, screen-reader labels, and contrast.",C.cyan],["Support more workflows","Add citation export and document import with privacy checks.",C.blue]];
 fut.forEach((a,i)=>{let x=56+(i%2)*430,y=166+Math.floor(i/2)*103;box(s,"Future card "+i,x,y,405,88,C.panel,C.line,15);circ(s,"Future number circle "+i,x+14,y+13,30,"#123560",a[2],1.3);text(s,"Future number "+i,String(i+1),x+14,y+20,30,18,{size:"10pt",bold:true,color:a[2],align:"center",valign:"middle"});text(s,"Future heading "+i,a[0],x+58,y+11,330,22,{size:"14pt",bold:true});text(s,"Future text "+i,a[1],x+58,y+40,330,35,{size:"11pt",color:C.muted})});
 text(s,"Future scope note","These are proposed enhancements, not current features.",78,622,1000,28,{size:"12pt",color:C.muted});notes(s,"Future-scope ideas are proposals based on current feature boundaries and literature on human review and AI reliability. They are not presented as implemented features.");
}
// 12 Conclusion
{
 const s=body("Conclusion","Research Navigator gives students a connected starting workflow for early-stage research");
 box(s,"Conclusion hero",76,208,1128,225,"#0E2B55","#2477C7",20);text(s,"Conclusion headline","From a first idea\nto a practical research roadmap",112,244,700,100,{size:"29pt",bold:true,valign:"middle"});text(s,"Conclusion description","Learn, explore topics, search papers, plan milestones, and keep work in one student workspace.",114,362,700,48,{size:"15pt",color:C.pale});
 circ(s,"Conclusion idea",936,263,96,"#123D78",C.cyan,2);text(s,"Conclusion idea label","IDEA",945,297,78,26,{size:"12pt",bold:true,color:C.cyan,align:"center",valign:"middle"});arrow(s,"Conclusion arrow",1043,300,42,21);circ(s,"Conclusion plan",1092,263,96,"#123D78",C.green,2);text(s,"Conclusion plan label","PLAN",1101,297,78,26,{size:"12pt",bold:true,color:C.green,align:"center",valign:"middle"});
 text(s,"Conclusion caution","Use AI as guidance. Verify papers and research claims with original sources and a supervisor.",113,469,1040,55,{size:"16pt",bold:true,color:C.cyan,valign:"middle"});text(s,"Conclusion thank you","Thank you",78,572,540,48,{size:"24pt",bold:true});text(s,"Conclusion team","Vijaya Patil, Rohini Ambalajeri, Manjunath Jalikatti, Vishwanath Hiremath",80,627,1060,25,{size:"12pt",color:C.muted});notes(s,"Conclusion summarizes current features. The presentation emphasizes verification of AI output and paper claims.");
}

await fs.mkdir(DRAFT,{recursive:true});await fs.mkdir(path.dirname(OUT),{recursive:true});
const SCALE=0.75;
for(const s of deck.slides.items){
 const isCover=s.index===0; if(!isCover){s.placeholders.getItem("title").position={left:56,top:36,width:848,height:40};s.placeholders.getItem("subtitle").position={left:56,top:80,width:848,height:30};}
 for(const sh of s.shapes.items){
  if(sh.position){sh.position={left:sh.position.left*SCALE,top:sh.position.top*SCALE,width:sh.position.width*SCALE,height:sh.position.height*SCALE}}
  if(sh.text){const st=sh.text.style;if(!isCover&&st&&typeof st==="object"&&st.fontSize&&sh.name!=="Slide title"&&sh.name!=="Slide subtitle"){const fs=String(st.fontSize);const m=fs.match(/^(\d+(?:\.\d+)?)(pt|px)$/);if(m){const value=Math.round(Number(m[1])*SCALE*2)/2;sh.text.style={...st,fontSize:`${value}${m[2]}`}}}}
  if(sh.line&&typeof sh.line==="object"&&sh.line.width){sh.line={...sh.line,width:sh.line.width*SCALE}}
 }
}for(const [i,s] of deck.slides.items.entries()){
 const png=await deck.export({slide:s,format:"png",scale:1});await fs.writeFile(path.join(DRAFT,`slide-${String(i+1).padStart(2,"0")}.png`),new Uint8Array(await png.arrayBuffer()));
 const lay=await s.export({format:"layout"});await fs.writeFile(path.join(DRAFT,`slide-${String(i+1).padStart(2,"0")}.layout.json`),await lay.text());
}
const montage=await deck.export({format:"png",montage:{columns:3,slideWidth:420,padding:18,gap:16}});await fs.writeFile(path.join(DRAFT,"montage.png"),new Uint8Array(await montage.arrayBuffer()));
const pptx=await PresentationFile.exportPptx(deck);await pptx.save(path.join(DRAFT,"candidate.pptx"));
console.log(JSON.stringify({slides:deck.slides.items.length,font,draft:path.join(DRAFT,"candidate.pptx"),output:OUT}));
