---
summary: "産業用エッジMQTT・OPC-UA・ModbusテレメトリエージェントのQoSとCleanSession不整合、危険なretainコマンドトピック、無効化されたTLS検証やCA/SPKIピニング欠如、無制限メモリキューのOOMリスク、LWT監視漏れを監査します。"
use-when: "エッジゲートウェイのテレメトリスクリプト、ブローカークライアント設定、切断時ストアアンドフォワードバッファを監査するときに使います。"
not-for: "署名付きA/B OTAファームウェアカナリア配信やPLCラダー・安全インターロック境界の設計には向きません。"
sample-prompts:
  - "paho-mqttでclean_session=TrueのままQoS 1配信を期待し、モーターCMD/STARTをretain=Trueで発行、tls_insecure_set(True)、無制限listキュー、will_set()欠落があるコードを監査して"
  - "産業用MQTTエッジのSQLite WALリングバッファとSPKI証明書ピニング更新設計を確認して"
---

# Industrial Edge MQTT QoS, Retain, TLS Pinning, and Ring Buffer Audit (JA catalog metadata)
