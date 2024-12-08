# AI Odyssey 2025 demo-project - AI Energy Savings
<div align="center">
<img src="./VirtualAIOdysseyLogo.png" width="150" height="150">
</div>
<br/>

<b> SLIDES</b>
<br/><b>https://docs.google.com/presentation/d/103wfyEPMsJtmJYuiibqf1weetW8GYX4MwtWVXjXrwMo/edit#slide=id.g3018b68efd1_0_429</b>

## Description
AI Energy Savings for RAN / Kepler Bot -> Helps Telco Admins to analyze Energy consumption patterns in their RAN Distributed Units (DU) in order to determine cost saving measures like shutting down specific nodes based on low traffic pattern predictions.

We are using the Granite 3 8B model through MaaS -> https://maas.apps.prod.rhoai.rh-aiservices-bu.com/admin/applications/2030

Here is the application architecture:
<br/>
![Application Architecture](langchain.png)

## Project Structure
This is a monorepo containing both frontend and backend components:
```
ai-energy-savings/
├── frontend/           # React frontend application
├── backend/           # Python FastApi application
```

## Demo Deployment Instructions

***Producing Kepler Data in Openshift***-
***Automated Way***<br/>
oc apply -f kepler.yaml <br/>
oc apply -f kepler_instance.yaml
<br/>

***Manual way*** (only if the automated way fails) <br/>
Kepler is a metrics exporter that uses eBPF to collect energy related system stats and export them. Learn more about kepler [here](https://www.redhat.com/en/blog/introducing-developer-preview-of-kepler-power-monitoring-for-red-hat-openshift).<br/>

***Install Operator***
- Navigate to OperatorHub
- Install Power Monitoring Operator
- Enable User Defined projects to be monitored by creating a configmap in openshift-power-monitoring project
```
apiVersion: v1
kind: ConfigMap
metadata:
  name: cluster-monitoring-config
  namespace: openshift-monitoring
data:
  config.yaml: |
    enableUserWorkload: true
```
- Grab Thanos querier to query our Node power consumption during the build process - This is our PROM_URL excluding trailing /api <br/>

**LLM**<br/>
We provide two options for leveraging an LLM. Option 1 is to use a managed service similar to https://maas.apps.prod.rhoai.rh-aiservices-bu.com/ <br/>
Option 2 is to deploy an LLM directly on OpenShift by creating a build in OpenShift using the Containerfile in the llm directory provided as part of this project.<br/>

***Application Local Install***
```
git clone https://gitlab.consulting.redhat.com/ai-odyssey-2025/ai-driven-energy-savings-for-ran/ai-energy-savings.git
```

***Frontend***

```
cd frontend
npm install
npm run dev

```


***Backend***

```
cd backend
pip install -r requirements.txt
uvicorn app:app --reload
```


**Deployment on Openshift**
--- Work in progress --





