import React, { useState } from "react";
import { View, Text, ScrollView, StyleSheet, Pressable, Linking, StatusBar, SafeAreaView, Platform } from "react-native";
import { StatusBar as ExpoStatusBar } from "expo-status-bar";

const C = { bg:"#0A0B0D", panel:"#14171B", panel2:"#1B201C", text:"#F4F3EF", muted:"#A0A39F", line:"#2B302E", lime:"#C6F36A" };
const projects = [
 { number:"01", category:"EDUCATION PLATFORM", name:"StudyFlow", description:"An academic management platform concept connecting students, teachers and administrators with tools for courses, assignments and grades.", stack:["React","PHP","MySQL"], mark:"SF." },
 { number:"02", category:"FINTECH CONCEPT", name:"The World's Bank", description:"A digital banking application concept focused on account experiences, transaction history, savings goals and tier-based account access.", stack:["Web Development","UI Design"], mark:"WB" },
 { number:"03", category:"BUSINESS WEBSITE", name:"Davcom Mining Resources", description:"A corporate website direction for a mining resources company, designed to present its identity, services and contact information.", stack:["React","Responsive Design"], mark:"DAV" }
];
function Pill({children}) { return <View style={s.pill}><Text style={s.pillText}>{children}</Text></View>; }
function SectionTitle({eyebrow,title,accent}) { return <View style={s.sectionTitle}><Text style={s.eyebrow}>{eyebrow}</Text><Text style={s.heading}>{title}<Text style={s.headingMuted}>{accent}</Text></Text></View>; }
function Home({go}) {
 return <View>
  <View style={s.hero}>
   <View style={s.availability}><View style={s.dot}/><Text style={s.availabilityText}>AVAILABLE FOR OPPORTUNITIES</Text></View>
   <Text style={s.hello}>Hello, I'm</Text><Text style={s.heroName}>David{"\n"}<Text style={{color:C.lime}}>Timothy.</Text></Text>
   <Text style={s.role}>Software Engineering Student</Text>
   <Text style={s.body}>I build thoughtful digital experiences and practical solutions through code, creativity and continuous learning.</Text>
   <Pressable style={s.primaryButton} onPress={()=>go("Work")}><Text style={s.primaryButtonText}>EXPLORE MY WORK  ↗</Text></Pressable>
   <Pressable style={s.outlineButton} onPress={()=>go("Contact")}><Text style={s.outlineButtonText}>GET IN TOUCH</Text></Pressable>
   <View style={s.metaRow}><Text style={s.meta}>BASED IN NIGERIA</Text><View style={s.metaLine}/><Text style={s.meta}>LINCOLN UNIVERSITY</Text></View>
  </View>
  <View style={s.monogramCard}><Text style={s.cardEyebrow}>PORTFOLIO / 2026</Text><Text style={s.monogram}>D<Text style={{color:C.lime}}>T</Text></Text><View style={s.cardBottom}><Text style={s.cardEyebrow}>CREATIVE THINKING</Text><Text style={s.cardEyebrow}>BUILDING THE FUTURE<Text style={{color:C.lime}}>.</Text></Text></View></View>
  <View style={s.quickStats}><View style={s.stat}><Text style={s.statValue}>03</Text><Text style={s.statLabel}>FEATURED PROJECTS</Text></View><View style={s.stat}><Text style={s.statValue}>04</Text><Text style={s.statLabel}>SKILL AREAS</Text></View></View>
  <View style={s.section}><SectionTitle eyebrow="A LITTLE INTRODUCTION" title={"Curious mind.\n"} accent="Builder's mindset."/><Text style={s.body}>I'm David Timothy, a Software Engineering student at Lincoln University with an interest in building useful, accessible and well-designed digital products.</Text><Pressable onPress={()=>go("About")}><Text style={s.textLink}>MORE ABOUT ME  ↗</Text></Pressable></View>
 </View>;
}
function About() {
 const skills=[["01","Frontend","HTML · CSS · JavaScript · React"],["02","Backend","PHP · MySQL · REST concepts"],["03","Tools","Git · GitHub · VS Code"],["04","Approach","Problem-solving · Responsive design · Continuous learning"]];
 return <View style={s.page}>
  <SectionTitle eyebrow="01 / ABOUT ME" title={"Curious mind.\n"} accent="Builder's mindset."/>
  <Text style={s.body}>I'm David Timothy, a Software Engineering student at Lincoln University with an interest in building useful, accessible and well-designed digital products.</Text>
  <Text style={[s.body,{marginTop:14}]}>I enjoy turning ideas into working experiences, learning new technologies and improving each project through experimentation and problem-solving.</Text>
  <View style={s.separator}/><SectionTitle eyebrow="02 / WHAT I WORK WITH" title="Skills & " accent="technologies."/>
  {skills.map(([n,name,detail])=><View key={n} style={s.skillCard}><Text style={s.skillNumber}>{n}</Text><Text style={s.skillName}>{name}</Text><Text style={s.skillDetail}>{detail}</Text></View>)}
  <View style={s.education}><Text style={s.eyebrow}>EDUCATION</Text><Text style={s.projectName}>Lincoln University</Text><Text style={s.muted}>Software Engineering Student</Text></View>
 </View>;
}
function Work() {
 return <View style={s.page}><SectionTitle eyebrow="03 / SELECTED WORK" title="Projects with " accent="purpose."/><Text style={s.body}>A selection of ideas and digital products I've been working on.</Text>
 {projects.map(p=><View key={p.number} style={s.projectCard}><View style={s.projectArt}><Text style={s.projectMark}>{p.mark}</Text><Text style={s.cardEyebrow}>{p.category}</Text></View><View style={s.projectContent}><Text style={s.projectNumber}>{p.number} / 03</Text><Text style={s.projectName}>{p.name}</Text><Text style={s.projectDescription}>{p.description}</Text><View style={s.pills}>{p.stack.map(t=><Pill key={t}>{t}</Pill>)}</View></View></View>)}
 </View>;
}
function Contact() {
 const email="dave.comtimoradboy@gmail.com", phone="09162183137";
 const open=async url=>{try{await Linking.openURL(url);}catch(e){}};
 return <View style={s.page}><SectionTitle eyebrow="04 / GET IN TOUCH" title={"Let's make\n"} accent="it happen."/><Text style={s.body}>Have an idea, an opportunity or just want to say hello? Send me a message.</Text>
  <View style={s.contactCard}><Text style={s.eyebrow}>EMAIL ADDRESS</Text><Text style={s.contactValue}>{email}</Text><Pressable style={s.primaryButton} onPress={()=>open("mailto:"+email+"?subject="+encodeURIComponent("Hello David"))}><Text style={s.primaryButtonText}>SEND AN EMAIL  ↗</Text></Pressable></View>
  <View style={s.contactCard}><Text style={s.eyebrow}>PHONE</Text><Text style={s.contactValue}>{phone}</Text><Pressable style={s.outlineButton} onPress={()=>open("tel:"+phone)}><Text style={s.outlineButtonText}>CALL ME  ↗</Text></Pressable></View>
  <View style={s.contactCard}><Text style={s.eyebrow}>GITHUB</Text><Text style={s.contactValue}>Explore my code</Text><Pressable style={s.outlineButton} onPress={()=>open("https://github.com/davecomtimoradboy-dotcom")}><Text style={s.outlineButtonText}>VIEW GITHUB  ↗</Text></Pressable></View>
  <Text style={s.footerNote}>Designed & built by David Timothy.</Text>
 </View>;
}
export default function App() {
 const [tab,setTab]=useState("Home"), tabs=["Home","About","Work","Contact"];
 return <SafeAreaView style={s.safe}><ExpoStatusBar style="light" backgroundColor={C.bg}/>
  <View style={s.topBar}><Text style={s.logo}>DT<Text style={{color:C.lime}}>.</Text></Text><Text style={s.topLabel}>DAVID TIMOTHY / PORTFOLIO</Text></View>
  <ScrollView key={tab} style={s.scroll} contentContainerStyle={s.content} showsVerticalScrollIndicator={false}>
   {tab==="Home"&&<Home go={setTab}/ >}{tab==="About"&&<About/>}{tab==="Work"&&<Work/>}{tab==="Contact"&&<Contact/>}
   <Text style={s.copyright}>© {new Date().getFullYear()} DAVID TIMOTHY</Text>
  </ScrollView>
  <View style={s.tabBar}>{tabs.map(t=><Pressable key={t} onPress={()=>setTab(t)} style={s.tabItem}><Text style={[s.tabText,tab===t&&s.tabActive]}>{t.toUpperCase()}</Text>{tab===t&&<View style={s.tabIndicator}/>}</Pressable>)}</View>
 </SafeAreaView>;
}
const s=StyleSheet.create({
 safe:{flex:1,backgroundColor:C.bg,paddingTop:Platform.OS==="android"?StatusBar.currentHeight:0},
 topBar:{height:62,paddingHorizontal:24,borderBottomWidth:1,borderBottomColor:C.line,flexDirection:"row",alignItems:"center",justifyContent:"space-between"},
 logo:{fontSize:26,fontWeight:"800",letterSpacing:-2,color:C.text},topLabel:{fontSize:9,letterSpacing:1.4,color:C.muted},scroll:{flex:1},content:{paddingBottom:30},
 hero:{paddingHorizontal:26,paddingTop:48,paddingBottom:26},availability:{flexDirection:"row",alignItems:"center",gap:9,marginBottom:30},dot:{width:7,height:7,borderRadius:8,backgroundColor:C.lime},availabilityText:{fontSize:9,letterSpacing:1.4,color:C.muted},
 hello:{fontSize:17,color:C.muted,marginBottom:7},heroName:{fontSize:66,lineHeight:68,fontWeight:"800",letterSpacing:-4,color:C.text},role:{fontSize:17,fontWeight:"600",color:C.text,marginTop:23},
 body:{fontSize:14,lineHeight:24,color:C.muted,marginTop:16},primaryButton:{backgroundColor:C.lime,paddingVertical:16,paddingHorizontal:18,alignItems:"center",borderRadius:4,marginTop:24,alignSelf:"flex-start"},primaryButtonText:{fontSize:11,fontWeight:"800",letterSpacing:1,color:"#10140B"},
 outlineButton:{borderWidth:1,borderColor:C.line,paddingVertical:15,paddingHorizontal:18,alignItems:"center",borderRadius:4,marginTop:12,alignSelf:"flex-start"},outlineButtonText:{fontSize:11,fontWeight:"700",letterSpacing:1,color:C.text},
 metaRow:{flexDirection:"row",alignItems:"center",gap:10,marginTop:37},meta:{fontSize:8,letterSpacing:1.1,color:C.muted},metaLine:{height:1,width:25,backgroundColor:C.line},
 monogramCard:{marginHorizontal:24,marginTop:4,aspectRatio:1.08,backgroundColor:C.panel2,borderWidth:1,borderColor:"#303A2A",padding:18,justifyContent:"space-between"},cardEyebrow:{fontSize:8,letterSpacing:1.3,color:C.muted},monogram:{fontSize:130,fontWeight:"900",letterSpacing:-15,textAlign:"center",color:C.text},cardBottom:{flexDirection:"row",justifyContent:"space-between"},
 quickStats:{flexDirection:"row",marginHorizontal:24,marginTop:18,gap:12},stat:{flex:1,backgroundColor:C.panel,padding:18,borderWidth:1,borderColor:C.line},statValue:{fontSize:28,fontWeight:"800",color:C.lime},statLabel:{fontSize:8,letterSpacing:1,color:C.muted,marginTop:7},
 section:{paddingHorizontal:26,paddingTop:62,paddingBottom:28},sectionTitle:{marginBottom:18},eyebrow:{fontSize:9,letterSpacing:1.5,color:C.lime,marginBottom:15},heading:{fontSize:34,lineHeight:39,fontWeight:"700",letterSpacing:-1.5,color:C.text},headingMuted:{color:C.muted},textLink:{fontSize:10,fontWeight:"700",letterSpacing:1,color:C.lime,marginTop:22},
 page:{paddingHorizontal:24,paddingTop:40},separator:{height:1,backgroundColor:C.line,marginVertical:40},skillCard:{backgroundColor:C.panel,borderWidth:1,borderColor:C.line,padding:20,marginTop:10},skillNumber:{fontSize:10,color:C.lime,marginBottom:16},skillName:{fontSize:19,fontWeight:"700",color:C.text},skillDetail:{fontSize:12,lineHeight:20,color:C.muted,marginTop:8},
 education:{backgroundColor:C.panel2,padding:20,marginTop:30,marginBottom:30},muted:{fontSize:12,color:C.muted,marginTop:7},projectCard:{backgroundColor:C.panel,borderWidth:1,borderColor:C.line,marginTop:22,overflow:"hidden"},projectArt:{height:170,backgroundColor:"#1D2B22",alignItems:"center",justifyContent:"center",gap:16},projectMark:{fontSize:57,fontWeight:"900",letterSpacing:-4,color:"#D9EBC8"},projectContent:{padding:20},projectNumber:{fontSize:9,letterSpacing:1.3,color:C.lime},projectName:{fontSize:21,fontWeight:"700",color:C.text,marginTop:10},projectDescription:{fontSize:12,lineHeight:21,color:C.muted,marginTop:9},pills:{flexDirection:"row",flexWrap:"wrap",gap:7,marginTop:16},pill:{borderWidth:1,borderColor:C.line,paddingVertical:6,paddingHorizontal:9,borderRadius:3},pillText:{fontSize:9,color:"#D2D4CA"},
 contactCard:{backgroundColor:C.panel,padding:20,borderWidth:1,borderColor:C.line,marginTop:16},contactValue:{fontSize:15,fontWeight:"600",color:C.text,marginTop:6},footerNote:{fontSize:12,color:C.muted,marginTop:35,marginBottom:30},
 copyright:{fontSize:8,letterSpacing:1.2,color:"#666D68",textAlign:"center",paddingVertical:28},tabBar:{height:66,backgroundColor:"#101215",borderTopWidth:1,borderTopColor:C.line,flexDirection:"row",justifyContent:"space-around",alignItems:"center"},tabItem:{flex:1,height:"100%",alignItems:"center",justifyContent:"center",gap:8},tabText:{fontSize:9,letterSpacing:.7,color:C.muted,fontWeight:"700"},tabActive:{color:C.lime},tabIndicator:{position:"absolute",top:0,height:2,width:26,backgroundColor:C.lime}
});
