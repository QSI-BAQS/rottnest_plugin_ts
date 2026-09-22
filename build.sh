#!/bin/bash

BUILD_DIR='./build'


rm -rf schema
rm -rf $BUILD_DIR
git clone git@github.com:quollnest/rottnest_plugin_ts.git $BUILD_DIR
cd $BUILD_DIR
npm install
npm run build

SCHEMA_SHA=$(cat ./schema/* | sha256sum | head -c 8)
cd ..
git checkout dist
rm -rf ./schema
mkdir ./schema
cp -r ./build/schema/* ./schema/
echo "$SCHEMA_SHA"
git add schema
git commit -m "BUILD: $SCHEMA_SHA"
git push origin dist
git checkout build-dist
