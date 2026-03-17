
NEW_DOCKER_IMAGE_VERSION=$(cat cicd/current_deployed_version.txt)
echo $NEW_DOCKER_IMAGE_VERSION
REMOTE_DEPLOY_COMMAND="/snap/bin/microk8s.kubectl set image deployment qr-gen-deployment qr-gen=matt404/qr-gen:"$NEW_DOCKER_IMAGE_VERSION
echo $REMOTE_DEPLOY_COMMAND
ssh ubuntu@app1.phx.domo $REMOTE_DEPLOY_COMMAND
#ssh rpi@app1.flg.domo $REMOTE_DEPLOY_COMMAND
