#!/bin/zsh
set -e
cd /Users/berke/Desktop/Developer/web/wgroup
B="https://d276s3zg8h21b2.cloudfront.net/user_37r2eWyE7G0MlfIH44IKc6STPQU"
SIG="X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=AKIAYPNTVMCGYPZMTKFK%2F20260605%2Feu-north-1%2Fs3%2Faws4_request&X-Amz-Date=20260605T000215Z&X-Amz-Expires=86400&X-Amz-SignedHeaders=content-type%3Bhost&X-Amz-Signature="
put(){ curl -sS -X PUT -H "Content-Type: image/png" --data-binary @"$1" "$B/$2.png?$SIG$3" -w "  $1 -> HTTP %{http_code}\n" -o /dev/null; }
put public/ad-render-v3/references/start_wquality.png f955a016-56c9-402b-a631-e05a2eee4c57 4031960989817c91354b032ebd5922eb1d14522a183d0fe77f84231c0e53f299
put public/ad-render-v3/references/start_wdigilab.png 7d4085e5-c9ea-4fda-885a-776d0360250c 15ce2afd6c3197e018c7d1105ae159d934a06d3e0695ece7bd29341f41c26344
put public/ad-render-v3/references/start_wstudio.png d40d3310-a913-4733-8f86-0f573eaa587d 2c5fa3f3b01fa8604f2fb172af6d9fe383ce2f9772ac1cfd4c82c6bdb3a53055
put public/ad-render-v3/candidates/wquality/q5.png f8006c40-b7a3-479e-ac33-b26032356daf a058cee544a49fd080cfa7ba2f0515420a0a31610c3c2dcefa6f052dd5e00a43
put public/ad-render-v3/candidates/wquality/q7.png 13c56548-28bd-46dd-bfd7-4dc30c1dfd07 565269d89723713c196f5f1877dfcfe13bbd76d51be3a4a6c1db3cbc13121078
put public/ad-render-v3/candidates/wdigilab/d1.png f5a6ae78-1ff0-4e33-9d55-847eda4ce562 e2ea66837328f5a2a31fa12df0c3a38a46dc179f8f892cdc075eb45b5ff7cdae
put public/ad-render-v3/candidates/wdigilab/d8.png e41ffc5a-3763-4706-9c3e-42d635f5af3d 2ab0f341ba9fdc75d1c0795c5e7a3bc4f780a19b4ca17e9cfb230a2ff7b1038c
put public/ad-render-v3/candidates/wstudio/w3.png 7753ff42-49e5-454f-a09b-383ac382e39c 7d6142eb5402b72ed8d36a5551c4d30c9cf2ab73cc53a25e6c184274331bf860
put public/ad-render-v3/candidates/wstudio/w5.png f0eaf055-f9c2-4582-aa55-f1e8f51f0190 e507d2a80c70301ad2a1080a4529bfb22c38efb0e4a41d03801f44b46d5c65bd
put public/ad-render-v3/candidates/wstudio/w7.png ac27fbee-9806-47e2-8b6b-5636ee5a7d1c 033b7d146429a557b1fdb9626b4c2f398395959bc4c5df81fa16ddbd41fba2ee
put public/ad-render-v3/candidates/s2/s1.png adf58709-3ef1-48ab-9dcf-8dce23258749 f10d90ed87acd4929e001ff18446d0800002bb0dab4048c067c8a364397c763b
put public/ad-render-v3/candidates/s2/s7.png ec47ec0e-75d4-49f7-96d7-cd8bfd388211 d96bab8568da6c1007b765cd037f86bf0c6dd2bad01f936443936d47e1d815f1
put public/ad-render-v3/candidates/s3/s2.png c7c78062-d35e-4a3a-a0cf-34dd45456532 d9f06f2d62d891a368f6bc5e26be03a89cc90d5625222550cf0ef3e48751748f
echo "all PUTs done"
