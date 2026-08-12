#!/usr/bin/env python3
import os
import os.path
import subprocess
import sys
import json

DIR_ORIG="MPN2-Gallery-Full"
DIR_DEST="MPN2-Gallery-Thumbs"
JS_FILE="images.js"
ZIP_FILE="MPN2-Gallery-All_20260813a.zip"
ZIP_DIR=os.path.splitext(ZIP_FILE)[0]

if os.path.exists(ZIP_DIR):
	print("Remove existing ZIP dir...")
	subprocess.run(["rm","-r",ZIP_DIR],check=True)
if os.path.exists(ZIP_FILE):
	print("Remove existing ZIP...")
	subprocess.run(["rm",ZIP_FILE],check=True)
if os.path.exists(DIR_DEST):
	print("Remove destination dir...")
	subprocess.run(["rm","-r",DIR_DEST],check=True)

print("Copy ZIP dir...")
subprocess.run(["cp","-r",DIR_ORIG,ZIP_DIR])
print("Zipping...")
subprocess.run(["zip","-r",ZIP_FILE,ZIP_DIR])
print("Remove ZIP dir...")
subprocess.run(["rm","-r",ZIP_DIR],check=True)


print("Create destination dir...")
subprocess.run(["mkdir",DIR_DEST],check=True)

jdat=[]
images=list(os.listdir(DIR_ORIG))
images.sort(key=lambda x:str({"_":1,"D":3,"S":2}.get(x[0],ord(x[0])))+x)

for filename in images:
	purename,ext=os.path.splitext(filename)
	fp_orig=os.path.join(DIR_ORIG,filename)
	fp_dest=os.path.join(DIR_DEST,purename+"_THUMB.jpg")
	

	args=["magick",fp_orig,"-resize","480x320","-quality","80",fp_dest]
	print(">"+" ".join(args))
	subprocess.run(args,check=True)
	

	jdat.append({
		"filename":filename,
		"thumbpath":fp_dest,
		"origpath":fp_orig})

with open(JS_FILE,"w",encoding="utf-8") as f:
	s=json.dumps(jdat,ensure_ascii=False,indent=2)
	f.write("export const gallery_data="+s+";\n")
