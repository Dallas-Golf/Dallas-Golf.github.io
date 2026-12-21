// GUIDE ONLY: prices and specs are approximate and may be out of date or inaccurate. Prices re-checked 2026-12-16 against retailer and manufacturer pages, except Rapsodo MLM2PRO, BenQ AH500ST and BenQ AH700ST, which were not re-checked.
const LM=[
["Garmin Approach R10","Radar, behind ball",15,15,499,600,"$99.99/yr","Yes","","floor",1,"est",null],
["Rapsodo MLM2PRO","Radar + cameras, behind",14,15.5,400,600,"$199.99/yr or $599.99 lifetime","Yes (Premium)","Needs marked balls for spin","floor",1,"marked",null],
["Square Golf Home Edition","Camera, beside",13,13,699,699,"None","Yes","Marked ball for spin","floor",0,"marked",null],
["FlightScope Mevo Gen2","Radar + camera, behind",16,21,1149,1299,"None required","Yes","Sources differ on depth (16-21 ft); stickers/marked balls indoors","floor",1,"marked",null],
["SkyTrak ST MAX","Camera + radar, beside",13,13,1695,1695,"$99.99-$599.99/yr","No","","floor",0,"measured",null],
["Foresight GC2 (new)","Cameras, beside",null,null,1699,1699,"Free; $199-$599/yr","Not yet","Room depth not listed","floor",0,"measured",null],
["Uneekor EYE MINI LITE","Camera, beside",13,13,1699,1999,"$199/yr","Yes (Pro)","Spin on regular balls","floor",0,"measured",null],
["Garmin Approach R50","Cameras + screen, beside",13,13,4499,4999,"Garmin Golf","Yes","","floor",0,"measured",null],
["Foresight GC3","Camera, beside",13,13,3999,6999,"$494/yr","Yes (Gold)","Store sale $3,999; list $6,999","floor",0,"measured",null],
["ProTee VX","Overhead camera",null,null,6500,6500,"Not verified","Yes","Ball and club data; built-in swing cameras","overhead",0,"measured",9],
["Uneekor EYE XR","Overhead camera, rear-mounted",null,null,5499,5999,"$199/yr (Pro)","Yes","Rear-mounted, stickerless; $5,999 with AIMY Studio cameras","overhead",0,"measured",9],
["TruGolf APOGEE","Overhead camera",null,null,6500,7995,"Not verified","No (E6 Connect only)","E6 Connect only; sale $6,500, list $7,995","overhead",0,"measured",9],
["Foresight Falcon","Overhead photometric",null,null,14499,16999,"Not verified","Yes","Matches GC3 accuracy per source; sale $14,499, list $16,999","overhead",0,"measured",9.5],
["Uneekor EYE XO2","Overhead cameras",18,18,7999,10999,"$199-$399/yr or $1,999 lifetime","Yes","Min room 18 x 13 x 9 ft; 20 x 14 x 10 ft recommended; sale $7,999, list $10,999","overhead",0,"measured",9.5],
["TrackMan iO","Overhead radar + camera",null,null,13995,13995,"$700-$1,100/yr","No","TrackMan software only","overhead",0,"measured",10]];
const PJ=[
["BenQ TH671ST",3000,.69,.83,1920,"1080p",829,849,"16:9",["16:9","4:3"]],
["Optoma ZW350ST",3600,.521,.521,1280,"WXGA",815,909,"16:10",["4:3","16:9"]],
["Optoma GT2400HDR",4200,.496,.496,1920,"1080p",1299,1599,"16:9",["4:3","16:10"]],
["Optoma UHD35STx",3600,.5,.5,3840,"4K",1299,1400,"16:9",["4:3"]],
["ViewSonic LS711HD",4200,.496,.496,1920,"1080p",1364,1399,"16:9",null],
["BenQ AH500ST",4000,.5,.5,1920,"1080p",1900,2000,"16:9",null],
["BenQ AH700ST",4000,.69,.83,1920,"1080p",null,null,"16:9",["16:10","4:3"]],
["BenQ AK700ST",4000,.69,.83,3840,"4K",2884,2999,"16:9",["16:10","4:3"]],
["Optoma GT3900UHD",4000,.496,.496,3840,"4K",1425,1499,"16:9",["16:10","4:3"]],
["BenQ LK936ST",5000,.81,.89,3840,"4K",4899,4899,"16:9",["16:10","4:3"]]];
// TIERS: used by the Hardware guide. First value is the tier (main, budget, premium, more), second is the short label.
const TIER={
"Garmin Approach R10":["budget","Budget pick"],
"Square Golf Home Edition":["budget","Budget camera unit"],
"Rapsodo MLM2PRO":["main","Best budget accuracy"],
"FlightScope Mevo Gen2":["main","No subscription"],
"SkyTrak ST MAX":["main","Best fit for tight rooms"],
"Uneekor EYE MINI LITE":["main","Best for a dedicated sim room"],
"Foresight GC3":["premium","Premium pick"],
"Garmin Approach R50":["premium","Camera unit with screen"],
"ProTee VX":["premium","Overhead, permanent"],
"Uneekor EYE XR":["premium","Overhead, permanent"],
"TruGolf APOGEE":["premium","Overhead, permanent"],
"Foresight Falcon":["premium","Overhead, permanent"],
"Uneekor EYE XO2":["premium","Overhead, permanent"],
"TrackMan iO":["premium","Overhead, permanent"],
"BenQ TH671ST":["budget","Budget pick"],
"Optoma GT2400HDR":["main","Common 1080p pick"],
"BenQ AK700ST":["main","Common 4K pick"],
"BenQ LK936ST":["premium","Premium 4K laser"]
};
