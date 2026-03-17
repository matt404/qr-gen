ssh ubuntu@app1.phx.domo "/snap/bin/microk8s.kubectl delete deployment qr-gen-deployment"
ssh ubuntu@app1.phx.domo "/snap/bin/microk8s.kubectl delete ingress qr-gen-ingress"
ssh ubuntu@app1.phx.domo "/snap/bin/microk8s.kubectl delete svc qr-gen"
