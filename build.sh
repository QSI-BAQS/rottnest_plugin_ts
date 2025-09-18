#!/bin/bash

BUILD_DIR='./build'
rm -rf $BUILD_DIR
git clone git@github.com:quollnest/rottnest-plugin-ts.git $BUILD_DIR
cd $BUILD_DIR
npm run build

SCHEMA_SHA=$(cat ./schema/* | sha256sum | head -c 8)
rm -rf ../schema
mkdir ../schema
cp -r ./schema/* ../schema
cd ..
git add schema
git checkout dist
git commit -m "BUILD: $SCHEMA_SHA"
git push origin dist
