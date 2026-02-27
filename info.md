# VinFast Raw Telemetry Data Payload Schema

The `info.md` document below covers the raw telemetry data payload mapping that is returned via MQTT from VinFast API endpoints.

## Structure of Telemetry Mapping

The telemetry mappings are based on the **LwM2M (Lightweight M2M)** object model schema:
- `Object ID`: Identifies the sub-system or ECU.
- `Instance ID`: Identifies the specific instance of the sub-system.
- `Resource ID`: Identifies the exact property or data point (like SOC, temperature, version).

It usually manifests as: `/ObjectID/InstanceID/ResourceID` or `ObjectID_InstanceID_ResourceID` (e.g., `34183_1_9`).

## Known Master Object IDs
- `6` : Location & GPS
- `10350` : Lights System
- `10351` : Door & Boot/Hood System
- `34180` : Vehicle Identifier & Identity
- `34181` : Vehicle Master Info (Variant, Model, Production Year)
- `34183` : Core Vehicle Status (Speed, Odometer, SoC, T/P)
- `34184` : Climate & Air Conditioning Information
- `34185` : Vehicle Crash Status

> *Note: 34197 and other 34xxx objects are also used for BMS Health, Battery Serials and Firmware mapping.*

---

## Detailed Alias Mappings

### 1. Battery & Charging Health
| Alias | LwM2M Path | Description | Store Key |
|-------|------------|-------------|-----------|
| `BMS_STATUS_STATE_OF_HEALTH` | `/34197/0/0` | High Voltage Battery SOH (%) | `soh_percentage` |
| `VEHICLE_STATUS_HV_BATTERY_SOC` | `/34183/1/9` | High Voltage Battery SOC (%) | `battery_level` |
| `VEHICLE_STATUS_LV_BATTERY_SOC` | `/34183/1/5` | Low Voltage (12V) Battery SOC (%) | `battery_health_12v` |
| `BMS_STATUS_BATTERY_TYPE` | N/A | Battery Chemistry Type | `battery_type` |
| `BMS_STATUS_BATTERY_SERIAL_NUMBER` | `/34196/0/1` | Battery Serial Number | `battery_serial` |
| `BMS_STATUS_BATTERY_DECODED_MANUFACTURE_DATE` | `/34197/0/2` | Battery Manufacture Date | `battery_manufacture_date` |
| `CHARGE_CONTROL_CURRENT_TARGET_SOC` | N/A | Target charge limit setting | `target_soc` |
| `CHARGING_STATUS_CHARGING_STATUS` | N/A | Charging Active status (0: Plug in, 1: Charging...) | `charging_status` |
| `CHARGING_STATUS_CHARGING_REMAINING_TIME` | N/A | Estimated Time Remaining for full charge | `remaining_charging_time` |
| `BMS_STATUS_NOMINAL_CAPACITY_OF_THE_BATTERY_PACK` | N/A | Nominal Capacity of HV Battery (kWh) | `battery_nominal_capacity_kwh` |

### 2. General Drive & Vehicle Stats
| Alias | LwM2M Path | Description | Store Key |
|-------|------------|-------------|-----------|
| `VEHICLE_STATUS_ODOMETER` | `/34183/1/3` | Total Vehicle Distance (km) | `odometer` |
| `VEHICLE_STATUS_REMAINING_DISTANCE` | `/34183/1/11` | Estimated Range (km) | `range` |
| `VEHICLE_STATUS_VEHICLE_SPEED` | `/34183/1/2` | Current Vehicle Speed | `speed` |
| `VEHICLE_STATUS_GEAR_POSITION` | `/34183/1/1` | Current Gear Position | `gear_position` |
| `VEHICLE_STATUS_IGNITION_STATUS` | `/34183/1/10` | Vehicle Ignition Status | `ignition_status` |
| `VEHICLE_STATUS_CENTRAL_LOCK_STATUS` | `/34183/1/14` | Central Lock Enablity | `central_lock_status` |
| `VEHICLE_STATUS_HANDBRAKE_STATUS` | `/34183/1/29` | Parking Brake Status | `handbrake_status` |
| `REMOTE_CONTROL_DOOR_STATUS` | N/A | Lock state (true = locked) | `is_locked` |
| `REMOTE_CONTROL_WINDOW_STATUS` | N/A | Window up/down state | `window_status` |

### 3. Tires (Pressure & Temperature)
| Alias | LwM2M Path | Description | Store Key |
|-------|------------|-------------|-----------|
| `VEHICLE_STATUS_FRONT_LEFT_TIRE_PRESSURE` | `/34183/1/16` | Front-Left Tire Pressure | `tire_pressure_fl` |
| `VEHICLE_STATUS_FRONT_RIGHT_TIRE_PRESSURE` | `/34183/1/17` | Front-Right Tire Pressure | `tire_pressure_fr` |
| `VEHICLE_STATUS_REAR_LEFT_TIRE_PRESSURE` | `/34183/1/18` | Rear-Left Tire Pressure | `tire_pressure_rl` |
| `VEHICLE_STATUS_REAR_RIGHT_TIRE_PRESSURE` | `/34183/1/19` | Rear-Right Tire Pressure | `tire_pressure_rr` |
| `VEHICLE_STATUS_FRONT_LEFT_TIRE_TEMPERATURE`| `/34183/1/20` | Front-Left Tire Temp | `tire_temp_fl` |
| `VEHICLE_STATUS_FRONT_RIGHT_TIRE_TEMPERATURE`|`/34183/1/21` | Front-Right Tire Temp | `tire_temp_fr` |
| `VEHICLE_STATUS_REAR_LEFT_TIRE_TEMPERATURE` | `/34183/1/22` | Rear-Left Tire Temp | `tire_temp_rl` |
| `VEHICLE_STATUS_REAR_RIGHT_TIRE_TEMPERATURE`| `/34183/1/23` | Rear-Right Tire Temp | `tire_temp_rr` |

### 4. Heating, Ventilation, and Air Conditioning (Climate)
| Alias | LwM2M Path | Description | Store Key |
|-------|------------|-------------|-----------|
| `VEHICLE_STATUS_AMBIENT_TEMPERATURE` | `/34183/1/7` | Outside Ambient Temp | `outside_temp` |
| `CLIMATE_INFORMATION_DRIVER_TEMPERATURE` | `/34184/1/6` | Driver Zone Inner AC Temp | `inside_temp` |
| `CLIMATE_INFORMATION_PASSENGER_TEMPERATURE` | `/34184/1/7` | Passenger AC Temp | `climate_passenger_temp` |
| `CLIMATE_INFORMATION_DRIVER_AIR_BLOW_LEVEL` | `/34184/1/25` | AC Fan Speed Level | `fan_speed` |
| `VEHICLE_STATUS_INTERIOR_TEMPERATURE` | `/34183/1/15` | Fallback Inner Cabin Temp | `inside_temp` |

### 5. Doors, Trunks, and Hoods (Object 10351, Resource 50)
*For these parts, the `InstanceID` (iid) identifies the specific door.*
| Alias / Door | LwM2M Path | Description | Store Key |
|--------------|------------|-------------|-----------|
| `DOOR_AJAR_FRONT_RIGHT_DOOR_STATUS` | `/10351/1/50` | Front Right Door | `door_fr` |
| `DOOR_AJAR_FRONT_LEFT_DOOR_STATUS` | `/10351/2/50` | Front Left Door | `door_fl` |
| `DOOR_AJAR_REAR_RIGHT_DOOR_STATUS` | `/10351/3/50` | Rear Right Door | `door_rr` |
| `DOOR_AJAR_REAR_LEFT_DOOR_STATUS` | `/10351/4/50` | Rear Left Door | `door_rl` |
| `DOOR_BONNET_DOOR_STATUS` | `/10351/5/50` | Hood (Bonnet) | `hood_status` |
| `DOOR_TRUNK_DOOR_STATUS` | `/10351/6/50` | Trunk (Tailgate) | `trunk_status` |

### 6. Location & GPS Tracking (Object 6)
| Alias | LwM2M Path | Description | Store Key |
|-------|------------|-------------|-----------|
| `LOCATION_LATITUDE` | `/6/1/0` | Latitude coordinate | `latitude` |
| `LOCATION_LONGITUDE` | `/6/1/1` | Longitude coordinate | `longitude` |
| `LOCATION_BEARING_DEGREE` | `/6/1/11` | Direction heading | `heading` |

### 7. Vehicle Software Components & ECUs
| Alias | LwM2M Path | Description | Store Key |
|-------|------------|-------------|-----------|
| `ECUS_BMS_SOFTWARE_VERSION` | N/A | Battery Management System Firmware | `bms_version` |
| `ECUS_GATEWAY_SOFTWARE_VERSION` | N/A | Gateway Module Firmware | `gateway_version` |
| `ECUS_INFORMATION_HEAD_UNIT` | N/A | Infotainment Head Unit version | `ecu_head_unit` |
| `ECUS_INFORMATION_MHU_SOFTWARE_VERSION` | N/A | MHU Firmware Version | `mhu_version` |
| `ECUS_INFORMATION_VCU_SOFTWARE_VERSION` | N/A | Vehicle Control Unit Version | `vcu_version` |
| `ECUS_INFORMATION_BCM_SOFTWARE_VERSION` | N/A | Body Control Module Firmware | `bcm_version` |
| `VERSION_INFO_TBOX_SOFTWARE_VERSION` | `/34200/0/0` | Telematics Box Software | `tbox_version` |
| `FIRMWARE_UPDATE_CURRENT_PKG_VERSION` | `/34201/0/0` | OTA Software Package Version | `firmware_version` |

### 8. System Health and Safety Alerts
| Alias | LwM2M Path | Description | Store Key |
|-------|------------|-------------|-----------|
| `BMS_STATUS_THERMAL_RUNAWAY_WARNING` | N/A | Thermal Warning Alert (0 = Normal) | `thermal_warning` |
| `CCARSERVICE_OBJECT_BOOKING_SERVICE_STATUS` | N/A | Booked Service Alerts | `service_alert` |

### 9. Special Feature Modes
| LwM2M Path | Description | Store Key |
|------------|-------------|-----------|
| `/34207/1/1` | Pet Mode Status | `pet_mode` |
| `/34206/1/1` | Camp Mode Status | `camp_mode` |
