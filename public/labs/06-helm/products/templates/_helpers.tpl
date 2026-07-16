{{- define "products.name" -}}products{{- end }}
{{- define "products.fullname" -}}{{ .Release.Name }}-{{ include "products.name" . }}{{- end }}
{{- define "products.labels" -}}
app.kubernetes.io/name: {{ include "products.name" . }}
app.kubernetes.io/instance: {{ .Release.Name }}
app.kubernetes.io/managed-by: {{ .Release.Service }}
helm.sh/chart: {{ .Chart.Name }}-{{ .Chart.Version | replace "+" "_" }}
{{- end }}
