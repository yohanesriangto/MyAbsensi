import * as __rspack_external__nestjs_common_a04939da from "@nestjs/common";
import * as __rspack_external__nestjs_config_8f4d8a2e from "@nestjs/config";
import * as __rspack_external__nestjs_core_d7b00a1a from "@nestjs/core";
import * as __rspack_external__nestjs_microservices_a8954161 from "@nestjs/microservices";
import * as __rspack_external__nestjs_swagger_7cd450b5 from "@nestjs/swagger";
import * as __rspack_external__nestjs_typeorm_40fdbe74 from "@nestjs/typeorm";
import * as __rspack_external_class_transformer_c5a479fb from "class-transformer";
import * as __rspack_external_class_validator_7b99ef4d from "class-validator";
import * as __rspack_external_dotenv_config_28eed144 from "dotenv/config";
import * as __rspack_external_file_type_c5538163 from "file-type";
import * as __rspack_external_node_crypto_2e7c4b46 from "node:crypto";
import * as __rspack_external_node_fs_promises_3b710708 from "node:fs/promises";
import * as __rspack_external_node_path_806ed179 from "node:path";
import * as __rspack_external_typeorm from "typeorm";
var __webpack_modules__ = ({
"@nestjs/common"(module) {

module.exports = __rspack_external__nestjs_common_a04939da;


},
"@nestjs/config"(module) {

module.exports = __rspack_external__nestjs_config_8f4d8a2e;


},
"@nestjs/core"(module) {

module.exports = __rspack_external__nestjs_core_d7b00a1a;


},
"@nestjs/microservices"(module) {

module.exports = __rspack_external__nestjs_microservices_a8954161;


},
"@nestjs/swagger"(module) {

module.exports = __rspack_external__nestjs_swagger_7cd450b5;


},
"@nestjs/typeorm"(module) {

module.exports = __rspack_external__nestjs_typeorm_40fdbe74;


},
"class-transformer"(module) {

module.exports = __rspack_external_class_transformer_c5a479fb;


},
"class-validator"(module) {

module.exports = __rspack_external_class_validator_7b99ef4d;


},
"dotenv/config"(module) {

module.exports = __rspack_external_dotenv_config_28eed144;


},
"file-type"(module) {

module.exports = __rspack_external_file_type_c5538163;


},
"node:crypto"(module) {

module.exports = __rspack_external_node_crypto_2e7c4b46;


},
"node:fs/promises"(module) {

module.exports = __rspack_external_node_fs_promises_3b710708;


},
"node:path"(module) {

module.exports = __rspack_external_node_path_806ed179;


},
"typeorm"(module) {

module.exports = __rspack_external_typeorm;


},
"./apps/attendance-service/src/attendance-service.controller.ts"(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  AttendanceServiceController: () => (AttendanceServiceController)
});
/* import */ var _nestjs_common__rspack_import_0 = __webpack_require__("@nestjs/common");
/* import */ var _nestjs_microservices__rspack_import_1 = __webpack_require__("@nestjs/microservices");
/* import */ var _attendance_service_service_js__rspack_import_2 = __webpack_require__("./apps/attendance-service/src/attendance-service.service.ts");
/* import */ var _services_dashboard_service_js__rspack_import_3 = __webpack_require__("./apps/attendance-service/src/services/dashboard.service.ts");
function _define_property(obj, key, value) {
    if (key in obj) {
        Object.defineProperty(obj, key, {
            value: value,
            enumerable: true,
            configurable: true,
            writable: true
        });
    } else obj[key] = value;
    return obj;
}
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") {
        r = Reflect.decorate(decorators, target, key, desc);
    } else {
        for(var i = decorators.length - 1; i >= 0; i--){
            if (d = decorators[i]) {
                r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
            }
        }
    }
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
function _ts_metadata(metadataKey, metadataValue) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") {
        return Reflect.metadata(metadataKey, metadataValue);
    }
}
function _ts_param(paramIndex, decorator) {
    return function(target, key) {
        decorator(target, key, paramIndex);
    };
}




class AttendanceServiceController {
    getHealth() {
        return this.attendanceService.getHealth();
    }
    getEmployeeDashboard(payload) {
        return this.dashboardService.getEmployeeDashboard(payload.userId);
    }
    createAttendance(payload) {
        return this.attendanceService.createAttendance(payload);
    }
    getTodayAttendance(payload) {
        return this.attendanceService.getTodayAttendance(payload.userId);
    }
    findMyHistory(payload) {
        return this.attendanceService.findMyHistory(payload.userId, payload.query);
    }
    findAll(query) {
        return this.attendanceService.findAll(query);
    }
    findOne(payload) {
        return this.attendanceService.findOne(payload.id);
    }
    getAttendancePhoto(payload) {
        return this.attendanceService.getAttendancePhoto(payload);
    }
    getHrdDashboard(payload) {
        return this.dashboardService.getHrdDashboard(payload.userId);
    }
    constructor(attendanceService, dashboardService){
        _define_property(this, "attendanceService", void 0);
        _define_property(this, "dashboardService", void 0);
        this.attendanceService = attendanceService;
        this.dashboardService = dashboardService;
    }
}
_ts_decorate([
    (0,_nestjs_microservices__rspack_import_1.MessagePattern)({
        cmd: 'attendance_health'
    }),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", []),
    _ts_metadata("design:returntype", void 0)
], AttendanceServiceController.prototype, "getHealth", null);
_ts_decorate([
    (0,_nestjs_microservices__rspack_import_1.MessagePattern)({
        cmd: 'dashboard_employee'
    }),
    _ts_param(0, (0,_nestjs_microservices__rspack_import_1.Payload)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Object
    ]),
    _ts_metadata("design:returntype", void 0)
], AttendanceServiceController.prototype, "getEmployeeDashboard", null);
_ts_decorate([
    (0,_nestjs_microservices__rspack_import_1.MessagePattern)({
        cmd: 'attendance_create'
    }),
    _ts_param(0, (0,_nestjs_microservices__rspack_import_1.Payload)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof CreateAttendancePayload === "undefined" ? Object : CreateAttendancePayload
    ]),
    _ts_metadata("design:returntype", void 0)
], AttendanceServiceController.prototype, "createAttendance", null);
_ts_decorate([
    (0,_nestjs_microservices__rspack_import_1.MessagePattern)({
        cmd: 'attendance_today'
    }),
    _ts_param(0, (0,_nestjs_microservices__rspack_import_1.Payload)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Object
    ]),
    _ts_metadata("design:returntype", void 0)
], AttendanceServiceController.prototype, "getTodayAttendance", null);
_ts_decorate([
    (0,_nestjs_microservices__rspack_import_1.MessagePattern)({
        cmd: 'attendance_find_my_history'
    }),
    _ts_param(0, (0,_nestjs_microservices__rspack_import_1.Payload)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Object
    ]),
    _ts_metadata("design:returntype", void 0)
], AttendanceServiceController.prototype, "findMyHistory", null);
_ts_decorate([
    (0,_nestjs_microservices__rspack_import_1.MessagePattern)({
        cmd: 'attendance_find_all'
    }),
    _ts_param(0, (0,_nestjs_microservices__rspack_import_1.Payload)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof QueryAttendanceDto === "undefined" ? Object : QueryAttendanceDto
    ]),
    _ts_metadata("design:returntype", void 0)
], AttendanceServiceController.prototype, "findAll", null);
_ts_decorate([
    (0,_nestjs_microservices__rspack_import_1.MessagePattern)({
        cmd: 'attendance_find_one'
    }),
    _ts_param(0, (0,_nestjs_microservices__rspack_import_1.Payload)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Object
    ]),
    _ts_metadata("design:returntype", void 0)
], AttendanceServiceController.prototype, "findOne", null);
_ts_decorate([
    (0,_nestjs_microservices__rspack_import_1.MessagePattern)({
        cmd: 'attendance_get_photo'
    }),
    _ts_param(0, (0,_nestjs_microservices__rspack_import_1.Payload)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof GetAttendancePhotoPayload === "undefined" ? Object : GetAttendancePhotoPayload
    ]),
    _ts_metadata("design:returntype", void 0)
], AttendanceServiceController.prototype, "getAttendancePhoto", null);
_ts_decorate([
    (0,_nestjs_microservices__rspack_import_1.MessagePattern)({
        cmd: 'dashboard_hrd'
    }),
    _ts_param(0, (0,_nestjs_microservices__rspack_import_1.Payload)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Object
    ]),
    _ts_metadata("design:returntype", void 0)
], AttendanceServiceController.prototype, "getHrdDashboard", null);
AttendanceServiceController = _ts_decorate([
    (0,_nestjs_common__rspack_import_0.Controller)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _attendance_service_service_js__rspack_import_2.AttendanceServiceService === "undefined" ? Object : _attendance_service_service_js__rspack_import_2.AttendanceServiceService,
        typeof _services_dashboard_service_js__rspack_import_3.DashboardService === "undefined" ? Object : _services_dashboard_service_js__rspack_import_3.DashboardService
    ])
], AttendanceServiceController);


},
"./apps/attendance-service/src/attendance-service.module.ts"(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  AttendanceServiceModule: () => (AttendanceServiceModule)
});
/* import */ var _nestjs_common__rspack_import_0 = __webpack_require__("@nestjs/common");
/* import */ var _nestjs_config__rspack_import_1 = __webpack_require__("@nestjs/config");
/* import */ var _nestjs_typeorm__rspack_import_2 = __webpack_require__("@nestjs/typeorm");
/* import */ var _app_database__rspack_import_3 = __webpack_require__("./libs/database/src/index.ts");
/* import */ var _attendance_service_controller_js__rspack_import_4 = __webpack_require__("./apps/attendance-service/src/attendance-service.controller.ts");
/* import */ var _attendance_service_service_js__rspack_import_5 = __webpack_require__("./apps/attendance-service/src/attendance-service.service.ts");
/* import */ var _services_photo_storage_service_js__rspack_import_6 = __webpack_require__("./apps/attendance-service/src/services/photo-storage.service.ts");
/* import */ var _services_dashboard_service_js__rspack_import_7 = __webpack_require__("./apps/attendance-service/src/services/dashboard.service.ts");
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") {
        r = Reflect.decorate(decorators, target, key, desc);
    } else {
        for(var i = decorators.length - 1; i >= 0; i--){
            if (d = decorators[i]) {
                r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
            }
        }
    }
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}








class AttendanceServiceModule {
}
AttendanceServiceModule = _ts_decorate([
    (0,_nestjs_common__rspack_import_0.Module)({
        imports: [
            _nestjs_config__rspack_import_1.ConfigModule.forRoot({
                isGlobal: true
            }),
            _app_database__rspack_import_3.DatabaseModule,
            _nestjs_typeorm__rspack_import_2.TypeOrmModule.forFeature([
                _app_database__rspack_import_3.AttendanceEntity,
                _app_database__rspack_import_3.EmployeeEntity,
                _app_database__rspack_import_3.UserEntity
            ])
        ],
        controllers: [
            _attendance_service_controller_js__rspack_import_4.AttendanceServiceController
        ],
        providers: [
            _attendance_service_service_js__rspack_import_5.AttendanceServiceService,
            _services_photo_storage_service_js__rspack_import_6.PhotoStorageService,
            _services_dashboard_service_js__rspack_import_7.DashboardService
        ]
    })
], AttendanceServiceModule);


},
"./apps/attendance-service/src/attendance-service.service.ts"(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  AttendanceServiceService: () => (AttendanceServiceService)
});
/* import */ var _nestjs_common__rspack_import_0 = __webpack_require__("@nestjs/common");
/* import */ var _nestjs_typeorm__rspack_import_1 = __webpack_require__("@nestjs/typeorm");
/* import */ var _nestjs_microservices__rspack_import_2 = __webpack_require__("@nestjs/microservices");
/* import */ var typeorm__rspack_import_3 = __webpack_require__("typeorm");
/* import */ var _app_database__rspack_import_4 = __webpack_require__("./libs/database/src/index.ts");
/* import */ var _app_common__rspack_import_5 = __webpack_require__("./libs/common/src/index.ts");
/* import */ var _services_photo_storage_service_js__rspack_import_6 = __webpack_require__("./apps/attendance-service/src/services/photo-storage.service.ts");
/* import */ var _utils_attendance_date_util_js__rspack_import_7 = __webpack_require__("./apps/attendance-service/src/utils/attendance-date.util.ts");
function _define_property(obj, key, value) {
    if (key in obj) {
        Object.defineProperty(obj, key, {
            value: value,
            enumerable: true,
            configurable: true,
            writable: true
        });
    } else obj[key] = value;
    return obj;
}
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") {
        r = Reflect.decorate(decorators, target, key, desc);
    } else {
        for(var i = decorators.length - 1; i >= 0; i--){
            if (d = decorators[i]) {
                r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
            }
        }
    }
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
function _ts_metadata(metadataKey, metadataValue) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") {
        return Reflect.metadata(metadataKey, metadataValue);
    }
}
function _ts_param(paramIndex, decorator) {
    return function(target, key) {
        decorator(target, key, paramIndex);
    };
}








class AttendanceServiceService {
    validateDateRange(startDate, endDate) {
        if (startDate && endDate && startDate > endDate) {
            throw new _nestjs_microservices__rspack_import_2.RpcException({
                statusCode: 400,
                message: 'Start date cannot be greater than end date'
            });
        }
    }
    mapAttendanceWithEmployee(attendance) {
        const employee = attendance.employee;
        const user = employee.user;
        return {
            ...this.mapAttendance(attendance),
            employee: {
                id: employee.id,
                userId: user.id,
                employeeId: user.employeeId,
                fullName: employee.fullName,
                email: user.email,
                department: employee.department,
                position: employee.position,
                isActive: user.isActive
            }
        };
    }
    getHealth() {
        return {
            service: 'attendance-service',
            status: 'running',
            message: 'Attendance Service is healthy'
        };
    }
    async getAttendancePhoto(payload) {
        const { attendanceId, userId } = payload;
        if (!Number.isSafeInteger(attendanceId) || attendanceId <= 0) {
            throw new _nestjs_microservices__rspack_import_2.RpcException({
                statusCode: 400,
                message: 'Invalid attendance ID'
            });
        }
        if (!Number.isSafeInteger(userId) || userId <= 0) {
            throw new _nestjs_microservices__rspack_import_2.RpcException({
                statusCode: 401,
                message: 'Invalid user identity'
            });
        }
        const user = await this.userRepository.findOne({
            where: {
                id: userId,
                isActive: true
            }
        });
        if (!user) {
            throw new _nestjs_microservices__rspack_import_2.RpcException({
                statusCode: 401,
                message: 'Unauthorized'
            });
        }
        const attendance = await this.attendanceRepository.findOne({
            where: {
                id: attendanceId
            },
            relations: {
                employee: true
            }
        });
        if (!attendance) {
            throw new _nestjs_microservices__rspack_import_2.RpcException({
                statusCode: 404,
                message: 'Attendance not found'
            });
        }
        const isHrd = user.role === _app_common__rspack_import_5.UserRole.HRD;
        const isOwner = user.role === _app_common__rspack_import_5.UserRole.EMPLOYEE && attendance.employee.userId === user.id;
        if (!isHrd && !isOwner) {
            throw new _nestjs_microservices__rspack_import_2.RpcException({
                statusCode: 403,
                message: 'You do not have permission to access this photo'
            });
        }
        return this.photoStorageService.getPhoto(attendance.photoPath);
    }
    async findAll(query) {
        const page = query.page ?? 1;
        const limit = query.limit ?? 10;
        const skip = (page - 1) * limit;
        this.validateDateRange(query.startDate, query.endDate);
        const queryBuilder = this.attendanceRepository.createQueryBuilder('attendance').innerJoinAndSelect('attendance.employee', 'employee').innerJoinAndSelect('employee.user', 'user');
        if (query.startDate) {
            queryBuilder.andWhere('attendance.attendanceDate >= :startDate', {
                startDate: query.startDate
            });
        }
        if (query.endDate) {
            queryBuilder.andWhere('attendance.attendanceDate <= :endDate', {
                endDate: query.endDate
            });
        }
        if (query.search?.trim()) {
            queryBuilder.andWhere(`(
        employee.fullName LIKE :search
        OR user.employeeId LIKE :search
        OR user.email LIKE :search
      )`, {
                search: `%${query.search.trim()}%`
            });
        }
        if (query.department?.trim()) {
            queryBuilder.andWhere('employee.department = :department', {
                department: query.department.trim()
            });
        }
        if (query.employeeId?.trim()) {
            queryBuilder.andWhere('user.employeeId = :employeeId', {
                employeeId: query.employeeId.trim().toUpperCase()
            });
        }
        queryBuilder.orderBy('attendance.attendanceDate', 'DESC').addOrderBy('attendance.checkIn', 'DESC').addOrderBy('attendance.id', 'DESC').skip(skip).take(limit);
        const [attendances, total] = await queryBuilder.getManyAndCount();
        return {
            data: attendances.map((attendance)=>this.mapAttendanceWithEmployee(attendance)),
            meta: {
                page,
                limit,
                total,
                totalPages: Math.ceil(total / limit)
            }
        };
    }
    async findOne(id) {
        if (!Number.isSafeInteger(id) || id <= 0) {
            throw new _nestjs_microservices__rspack_import_2.RpcException({
                statusCode: 400,
                message: 'Invalid attendance ID'
            });
        }
        const attendance = await this.attendanceRepository.findOne({
            where: {
                id
            },
            relations: {
                employee: {
                    user: true
                }
            }
        });
        if (!attendance) {
            throw new _nestjs_microservices__rspack_import_2.RpcException({
                statusCode: 404,
                message: 'Attendance not found'
            });
        }
        return {
            data: this.mapAttendanceWithEmployee(attendance)
        };
    }
    async findMyHistory(userId, query) {
        const employee = await this.getActiveEmployee(userId);
        const page = query.page ?? 1;
        const limit = query.limit ?? 10;
        const skip = (page - 1) * limit;
        this.validateDateRange(query.startDate, query.endDate);
        const queryBuilder = this.attendanceRepository.createQueryBuilder('attendance').where('attendance.employeeId = :employeeId', {
            employeeId: employee.id
        });
        if (query.startDate) {
            queryBuilder.andWhere('attendance.attendanceDate >= :startDate', {
                startDate: query.startDate
            });
        }
        if (query.endDate) {
            queryBuilder.andWhere('attendance.attendanceDate <= :endDate', {
                endDate: query.endDate
            });
        }
        queryBuilder.orderBy('attendance.attendanceDate', 'DESC').addOrderBy('attendance.id', 'DESC').skip(skip).take(limit);
        const [attendances, total] = await queryBuilder.getManyAndCount();
        return {
            data: attendances.map((attendance)=>this.mapAttendance(attendance)),
            meta: {
                page,
                limit,
                total,
                totalPages: Math.ceil(total / limit)
            }
        };
    }
    async getTodayAttendance(userId) {
        const employee = await this.getActiveEmployee(userId);
        const attendanceDate = (0,_utils_attendance_date_util_js__rspack_import_7.getJakartaDate)();
        const attendance = await this.attendanceRepository.findOne({
            where: {
                employeeId: employee.id,
                attendanceDate
            }
        });
        return {
            attendanceDate,
            hasCheckedIn: !!attendance,
            status: attendance ? 'CHECKED_IN' : 'NOT_CHECKED_IN',
            data: attendance ? this.mapAttendance(attendance) : null
        };
    }
    async createAttendance(payload) {
        const employee = await this.getActiveEmployee(payload.userId);
        this.validateLocation(payload);
        const checkIn = new Date();
        const attendanceDate = (0,_utils_attendance_date_util_js__rspack_import_7.getJakartaDate)(checkIn);
        const existingAttendance = await this.attendanceRepository.findOne({
            where: {
                employeeId: employee.id,
                attendanceDate
            }
        });
        if (existingAttendance) {
            throw new _nestjs_microservices__rspack_import_2.RpcException({
                statusCode: 409,
                message: 'You have already checked in today'
            });
        }
        if (!payload.photo) {
            throw new _nestjs_microservices__rspack_import_2.RpcException({
                statusCode: 400,
                message: 'Attendance photo is required'
            });
        }
        const photoPath = await this.photoStorageService.saveAttendancePhoto(payload.photo.base64, payload.photo.mimeType, attendanceDate);
        let savedAttendance;
        try {
            const attendance = this.attendanceRepository.create({
                employeeId: employee.id,
                attendanceDate,
                checkIn,
                photoPath,
                latitude: payload.latitude.toFixed(8),
                longitude: payload.longitude.toFixed(8),
                locationAccuracy: payload.locationAccuracy
            });
            savedAttendance = await this.attendanceRepository.save(attendance);
        } catch (error) {
            await this.photoStorageService.deletePhoto(photoPath);
            if (error instanceof typeorm__rspack_import_3.QueryFailedError) {
                const driverError = error.driverError;
                if (driverError.code === 'ER_DUP_ENTRY') {
                    throw new _nestjs_microservices__rspack_import_2.RpcException({
                        statusCode: 409,
                        message: 'You have already checked in today'
                    });
                }
            }
            throw new _nestjs_microservices__rspack_import_2.RpcException({
                statusCode: 500,
                message: 'Failed to create attendance'
            });
        }
        return {
            message: 'Attendance created successfully',
            data: this.mapAttendance(savedAttendance)
        };
    }
    async getActiveEmployee(userId) {
        if (!Number.isSafeInteger(userId) || userId <= 0) {
            throw new _nestjs_microservices__rspack_import_2.RpcException({
                statusCode: 401,
                message: 'Invalid user identity'
            });
        }
        const employee = await this.employeeRepository.findOne({
            where: {
                userId,
                user: {
                    isActive: true,
                    role: _app_common__rspack_import_5.UserRole.EMPLOYEE
                }
            },
            relations: {
                user: true
            }
        });
        if (!employee) {
            throw new _nestjs_microservices__rspack_import_2.RpcException({
                statusCode: 403,
                message: 'Active employee account is required'
            });
        }
        return employee;
    }
    validateLocation(payload) {
        const { latitude, longitude, locationAccuracy } = payload;
        if (!Number.isFinite(latitude) || latitude < -90 || latitude > 90) {
            throw new _nestjs_microservices__rspack_import_2.RpcException({
                statusCode: 400,
                message: 'Invalid latitude'
            });
        }
        if (!Number.isFinite(longitude) || longitude < -180 || longitude > 180) {
            throw new _nestjs_microservices__rspack_import_2.RpcException({
                statusCode: 400,
                message: 'Invalid longitude'
            });
        }
        if (!Number.isFinite(locationAccuracy) || locationAccuracy < 0 || locationAccuracy > 3.402823466e38) {
            throw new _nestjs_microservices__rspack_import_2.RpcException({
                statusCode: 400,
                message: 'Invalid location accuracy'
            });
        }
    }
    mapAttendance(attendance) {
        return {
            id: attendance.id,
            employeeId: attendance.employeeId,
            attendanceDate: attendance.attendanceDate,
            checkIn: attendance.checkIn,
            latitude: Number(attendance.latitude),
            longitude: Number(attendance.longitude),
            locationAccuracy: attendance.locationAccuracy,
            photoUrl: `/api/attendances/${attendance.id}/photo`,
            createdAt: attendance.createdAt,
            updatedAt: attendance.updatedAt
        };
    }
    constructor(attendanceRepository, employeeRepository, userRepository, photoStorageService){
        _define_property(this, "attendanceRepository", void 0);
        _define_property(this, "employeeRepository", void 0);
        _define_property(this, "userRepository", void 0);
        _define_property(this, "photoStorageService", void 0);
        this.attendanceRepository = attendanceRepository;
        this.employeeRepository = employeeRepository;
        this.userRepository = userRepository;
        this.photoStorageService = photoStorageService;
    }
}
AttendanceServiceService = _ts_decorate([
    (0,_nestjs_common__rspack_import_0.Injectable)(),
    _ts_param(0, (0,_nestjs_typeorm__rspack_import_1.InjectRepository)(_app_database__rspack_import_4.AttendanceEntity)),
    _ts_param(1, (0,_nestjs_typeorm__rspack_import_1.InjectRepository)(_app_database__rspack_import_4.EmployeeEntity)),
    _ts_param(2, (0,_nestjs_typeorm__rspack_import_1.InjectRepository)(_app_database__rspack_import_4.UserEntity)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof typeorm__rspack_import_3.Repository === "undefined" ? Object : typeorm__rspack_import_3.Repository,
        typeof typeorm__rspack_import_3.Repository === "undefined" ? Object : typeorm__rspack_import_3.Repository,
        typeof typeorm__rspack_import_3.Repository === "undefined" ? Object : typeorm__rspack_import_3.Repository,
        typeof _services_photo_storage_service_js__rspack_import_6.PhotoStorageService === "undefined" ? Object : _services_photo_storage_service_js__rspack_import_6.PhotoStorageService
    ])
], AttendanceServiceService);


},
"./apps/attendance-service/src/services/dashboard.service.ts"(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  DashboardService: () => (DashboardService)
});
/* import */ var _nestjs_common__rspack_import_0 = __webpack_require__("@nestjs/common");
/* import */ var _nestjs_typeorm__rspack_import_1 = __webpack_require__("@nestjs/typeorm");
/* import */ var _nestjs_microservices__rspack_import_2 = __webpack_require__("@nestjs/microservices");
/* import */ var typeorm__rspack_import_3 = __webpack_require__("typeorm");
/* import */ var _app_database__rspack_import_4 = __webpack_require__("./libs/database/src/index.ts");
/* import */ var _app_common__rspack_import_5 = __webpack_require__("./libs/common/src/index.ts");
/* import */ var _utils_attendance_date_util_js__rspack_import_6 = __webpack_require__("./apps/attendance-service/src/utils/attendance-date.util.ts");
function _define_property(obj, key, value) {
    if (key in obj) {
        Object.defineProperty(obj, key, {
            value: value,
            enumerable: true,
            configurable: true,
            writable: true
        });
    } else obj[key] = value;
    return obj;
}
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") {
        r = Reflect.decorate(decorators, target, key, desc);
    } else {
        for(var i = decorators.length - 1; i >= 0; i--){
            if (d = decorators[i]) {
                r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
            }
        }
    }
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
function _ts_metadata(metadataKey, metadataValue) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") {
        return Reflect.metadata(metadataKey, metadataValue);
    }
}
function _ts_param(paramIndex, decorator) {
    return function(target, key) {
        decorator(target, key, paramIndex);
    };
}







class DashboardService {
    async getEmployeeDashboard(userId) {
        const employee = await this.getActiveEmployee(userId);
        const today = (0,_utils_attendance_date_util_js__rspack_import_6.getJakartaDate)();
        const [year, month] = today.split('-').map(Number);
        const startOfMonth = `${year}-${String(month).padStart(2, '0')}-01`;
        const lastDay = new Date(Date.UTC(year, month, 0)).getUTCDate();
        const endOfMonth = `${year}-${String(month).padStart(2, '0')}-${String(lastDay).padStart(2, '0')}`;
        const [todayAttendance, monthlyAttendance, recentAttendances] = await Promise.all([
            this.attendanceRepository.findOne({
                where: {
                    employeeId: employee.id,
                    attendanceDate: today
                }
            }),
            this.attendanceRepository.count({
                where: {
                    employeeId: employee.id,
                    attendanceDate: (0,typeorm__rspack_import_3.Between)(startOfMonth, endOfMonth)
                }
            }),
            this.attendanceRepository.find({
                where: {
                    employeeId: employee.id
                },
                order: {
                    attendanceDate: 'DESC',
                    checkIn: 'DESC',
                    id: 'DESC'
                },
                take: 5
            })
        ]);
        const lastAttendance = recentAttendances[0] ?? null;
        return {
            employee: {
                id: employee.id,
                employeeId: employee.user.employeeId,
                fullName: employee.fullName,
                department: employee.department,
                position: employee.position
            },
            attendanceDate: today,
            summary: {
                hasCheckedIn: !!todayAttendance,
                status: todayAttendance ? 'CHECKED_IN' : 'NOT_CHECKED_IN',
                checkIn: todayAttendance?.checkIn ?? null,
                monthlyAttendance,
                lastAttendanceDate: lastAttendance?.attendanceDate ?? null
            },
            todayAttendance: todayAttendance ? this.mapAttendance(todayAttendance) : null,
            recentAttendances: recentAttendances.map((attendance)=>this.mapAttendance(attendance))
        };
    }
    async validateHrdAccount(userId) {
        if (!Number.isSafeInteger(userId) || userId <= 0) {
            throw new _nestjs_microservices__rspack_import_2.RpcException({
                statusCode: 401,
                message: 'Invalid user identity'
            });
        }
        const user = await this.userRepository.findOne({
            where: {
                id: userId,
                isActive: true
            }
        });
        if (!user) {
            throw new _nestjs_microservices__rspack_import_2.RpcException({
                statusCode: 401,
                message: 'Unauthorized'
            });
        }
        if (user.role !== _app_common__rspack_import_5.UserRole.HRD) {
            throw new _nestjs_microservices__rspack_import_2.RpcException({
                statusCode: 403,
                message: 'HRD account is required'
            });
        }
    }
    async getEmployeeStatistics() {
        const result = await this.employeeRepository.createQueryBuilder('employee').innerJoin('employee.user', 'user').select('COUNT(employee.id)', 'totalEmployees').addSelect(`SUM(
        CASE
          WHEN user.isActive = 1 THEN 1
          ELSE 0
        END
      )`, 'activeEmployees').where('user.role = :role', {
            role: _app_common__rspack_import_5.UserRole.EMPLOYEE
        }).getRawOne();
        const totalEmployees = Number(result?.totalEmployees ?? 0);
        const activeEmployees = Number(result?.activeEmployees ?? 0);
        return {
            totalEmployees,
            activeEmployees,
            inactiveEmployees: totalEmployees - activeEmployees
        };
    }
    async getTodayAttendanceCount(today) {
        return this.attendanceRepository.createQueryBuilder('attendance').innerJoin('attendance.employee', 'employee').innerJoin('employee.user', 'user').where('attendance.attendanceDate = :today', {
            today
        }).andWhere('user.isActive = :isActive', {
            isActive: true
        }).andWhere('user.role = :role', {
            role: _app_common__rspack_import_5.UserRole.EMPLOYEE
        }).getCount();
    }
    async getAttendanceTrend(dates) {
        const startDate = dates[0];
        const endDate = dates[dates.length - 1];
        const results = await this.attendanceRepository.createQueryBuilder('attendance').select('attendance.attendanceDate', 'date').addSelect('COUNT(attendance.id)', 'total').where('attendance.attendanceDate BETWEEN :startDate AND :endDate', {
            startDate,
            endDate
        }).groupBy('attendance.attendanceDate').orderBy('attendance.attendanceDate', 'ASC').getRawMany();
        const attendanceMap = new Map(results.map((item)=>[
                item.date,
                Number(item.total)
            ]));
        return dates.map((date)=>({
                date,
                total: attendanceMap.get(date) ?? 0
            }));
    }
    async getDepartmentSummary(today) {
        const results = await this.employeeRepository.createQueryBuilder('employee').innerJoin('employee.user', 'user').leftJoin('employee.attendances', 'attendance', 'attendance.attendanceDate = :today', {
            today
        }).select('employee.department', 'department').addSelect('COUNT(DISTINCT employee.id)', 'totalEmployees').addSelect('COUNT(DISTINCT attendance.employeeId)', 'checkedIn').where('user.isActive = :isActive', {
            isActive: true
        }).andWhere('user.role = :role', {
            role: _app_common__rspack_import_5.UserRole.EMPLOYEE
        }).groupBy('employee.department').orderBy('employee.department', 'ASC').getRawMany();
        return results.map((item)=>{
            const totalEmployees = Number(item.totalEmployees);
            const checkedIn = Number(item.checkedIn);
            const notCheckedIn = totalEmployees - checkedIn;
            const attendanceRate = totalEmployees > 0 ? Number((checkedIn / totalEmployees * 100).toFixed(2)) : 0;
            return {
                department: item.department,
                totalEmployees,
                checkedIn,
                notCheckedIn,
                attendanceRate
            };
        });
    }
    async getRecentAttendances(today) {
        const attendances = await this.attendanceRepository.find({
            where: {
                attendanceDate: today,
                employee: {
                    user: {
                        role: _app_common__rspack_import_5.UserRole.EMPLOYEE,
                        isActive: true
                    }
                }
            },
            relations: {
                employee: {
                    user: true
                }
            },
            order: {
                checkIn: 'DESC',
                id: 'DESC'
            },
            take: 5
        });
        return attendances.map((attendance)=>({
                id: attendance.id,
                attendanceDate: attendance.attendanceDate,
                checkIn: attendance.checkIn,
                photoUrl: `/api/attendances/${attendance.id}/photo`,
                employee: {
                    id: attendance.employee.id,
                    employeeId: attendance.employee.user.employeeId,
                    fullName: attendance.employee.fullName,
                    department: attendance.employee.department,
                    position: attendance.employee.position
                }
            }));
    }
    async getHrdDashboard(userId) {
        await this.validateHrdAccount(userId);
        const now = new Date();
        const today = (0,_utils_attendance_date_util_js__rspack_import_6.getJakartaDate)(now);
        const lastSevenDates = (0,_utils_attendance_date_util_js__rspack_import_6.getLastNDates)(7, now);
        const [employeeStatistics, checkedInToday, attendanceTrend, departmentSummary, recentAttendances] = await Promise.all([
            this.getEmployeeStatistics(),
            this.getTodayAttendanceCount(today),
            this.getAttendanceTrend(lastSevenDates),
            this.getDepartmentSummary(today),
            this.getRecentAttendances(today)
        ]);
        const { totalEmployees, activeEmployees, inactiveEmployees } = employeeStatistics;
        const notCheckedInToday = activeEmployees - checkedInToday;
        const attendanceRate = activeEmployees > 0 ? Number((checkedInToday / activeEmployees * 100).toFixed(2)) : 0;
        return {
            attendanceDate: today,
            summary: {
                totalEmployees,
                activeEmployees,
                inactiveEmployees,
                checkedInToday,
                notCheckedInToday,
                attendanceRate
            },
            attendanceTrend,
            departmentSummary,
            recentAttendances
        };
    }
    async getActiveEmployee(userId) {
        if (!Number.isSafeInteger(userId) || userId <= 0) {
            throw new _nestjs_microservices__rspack_import_2.RpcException({
                statusCode: 401,
                message: 'Invalid user identity'
            });
        }
        const employee = await this.employeeRepository.findOne({
            where: {
                userId,
                user: {
                    isActive: true,
                    role: _app_common__rspack_import_5.UserRole.EMPLOYEE
                }
            },
            relations: {
                user: true
            }
        });
        if (!employee) {
            throw new _nestjs_microservices__rspack_import_2.RpcException({
                statusCode: 403,
                message: 'Active employee account is required'
            });
        }
        return employee;
    }
    mapAttendance(attendance) {
        return {
            id: attendance.id,
            employeeId: attendance.employeeId,
            attendanceDate: attendance.attendanceDate,
            checkIn: attendance.checkIn,
            photoUrl: `/api/attendances/${attendance.id}/photo`,
            createdAt: attendance.createdAt,
            updatedAt: attendance.updatedAt
        };
    }
    constructor(attendanceRepository, employeeRepository, userRepository){
        _define_property(this, "attendanceRepository", void 0);
        _define_property(this, "employeeRepository", void 0);
        _define_property(this, "userRepository", void 0);
        this.attendanceRepository = attendanceRepository;
        this.employeeRepository = employeeRepository;
        this.userRepository = userRepository;
    }
}
DashboardService = _ts_decorate([
    (0,_nestjs_common__rspack_import_0.Injectable)(),
    _ts_param(0, (0,_nestjs_typeorm__rspack_import_1.InjectRepository)(_app_database__rspack_import_4.AttendanceEntity)),
    _ts_param(1, (0,_nestjs_typeorm__rspack_import_1.InjectRepository)(_app_database__rspack_import_4.EmployeeEntity)),
    _ts_param(2, (0,_nestjs_typeorm__rspack_import_1.InjectRepository)(_app_database__rspack_import_4.UserEntity)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof typeorm__rspack_import_3.Repository === "undefined" ? Object : typeorm__rspack_import_3.Repository,
        typeof typeorm__rspack_import_3.Repository === "undefined" ? Object : typeorm__rspack_import_3.Repository,
        typeof typeorm__rspack_import_3.Repository === "undefined" ? Object : typeorm__rspack_import_3.Repository
    ])
], DashboardService);


},
"./apps/attendance-service/src/services/photo-storage.service.ts"(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  PhotoStorageService: () => (PhotoStorageService)
});
/* import */ var _nestjs_common__rspack_import_0 = __webpack_require__("@nestjs/common");
/* import */ var _nestjs_config__rspack_import_1 = __webpack_require__("@nestjs/config");
/* import */ var _nestjs_microservices__rspack_import_2 = __webpack_require__("@nestjs/microservices");
/* import */ var node_fs_promises__rspack_import_3 = __webpack_require__("node:fs/promises");
/* import */ var node_path__rspack_import_4 = __webpack_require__("node:path");
/* import */ var node_crypto__rspack_import_5 = __webpack_require__("node:crypto");
/* import */ var file_type__rspack_import_6 = __webpack_require__("file-type");
function _define_property(obj, key, value) {
    if (key in obj) {
        Object.defineProperty(obj, key, {
            value: value,
            enumerable: true,
            configurable: true,
            writable: true
        });
    } else obj[key] = value;
    return obj;
}
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") {
        r = Reflect.decorate(decorators, target, key, desc);
    } else {
        for(var i = decorators.length - 1; i >= 0; i--){
            if (d = decorators[i]) {
                r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
            }
        }
    }
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
function _ts_metadata(metadataKey, metadataValue) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") {
        return Reflect.metadata(metadataKey, metadataValue);
    }
}







class PhotoStorageService {
    async getPhoto(photoPath) {
        const absolutePath = this.resolveSafePath(photoPath);
        let buffer;
        try {
            buffer = await (0,node_fs_promises__rspack_import_3.readFile)(absolutePath);
        } catch (error) {
            const fileError = error;
            if (fileError.code === 'ENOENT') {
                throw new _nestjs_microservices__rspack_import_2.RpcException({
                    statusCode: 404,
                    message: 'Attendance photo not found'
                });
            }
            this.logger.error('Failed to read attendance photo');
            throw new _nestjs_microservices__rspack_import_2.RpcException({
                statusCode: 500,
                message: 'Failed to read attendance photo'
            });
        }
        if (buffer.length === 0 || buffer.length > this.maxFileSize) {
            throw new _nestjs_microservices__rspack_import_2.RpcException({
                statusCode: 500,
                message: 'Invalid stored attendance photo'
            });
        }
        let detectedType;
        try {
            detectedType = await (0,file_type__rspack_import_6.fileTypeFromBuffer)(buffer);
        } catch  {
            throw new _nestjs_microservices__rspack_import_2.RpcException({
                statusCode: 500,
                message: 'Invalid stored attendance photo'
            });
        }
        if (!detectedType || ![
            'image/jpeg',
            'image/png'
        ].includes(detectedType.mime)) {
            throw new _nestjs_microservices__rspack_import_2.RpcException({
                statusCode: 500,
                message: 'Invalid stored attendance photo'
            });
        }
        return {
            base64: buffer.toString('base64'),
            mimeType: detectedType.mime
        };
    }
    async saveAttendancePhoto(base64, mimeType, attendanceDate) {
        if (typeof base64 !== 'string' || base64.length === 0) {
            throw new _nestjs_microservices__rspack_import_2.RpcException({
                statusCode: 400,
                message: 'Attendance photo is required'
            });
        }
        const maxBase64Length = Math.ceil(this.maxFileSize / 3) * 4;
        if (base64.length > maxBase64Length) {
            throw new _nestjs_microservices__rspack_import_2.RpcException({
                statusCode: 413,
                message: 'Photo exceeds maximum file size'
            });
        }
        const buffer = Buffer.from(base64, 'base64');
        if (buffer.length === 0 || buffer.toString('base64') !== base64) {
            throw new _nestjs_microservices__rspack_import_2.RpcException({
                statusCode: 400,
                message: 'Invalid photo data'
            });
        }
        if (buffer.length > this.maxFileSize) {
            throw new _nestjs_microservices__rspack_import_2.RpcException({
                statusCode: 413,
                message: 'Photo exceeds maximum file size'
            });
        }
        let detectedType;
        try {
            detectedType = await (0,file_type__rspack_import_6.fileTypeFromBuffer)(buffer);
        } catch  {
            throw new _nestjs_microservices__rspack_import_2.RpcException({
                statusCode: 400,
                message: 'Invalid photo file'
            });
        }
        const allowedMimeTypes = [
            'image/jpeg',
            'image/png'
        ];
        if (!detectedType || !allowedMimeTypes.includes(detectedType.mime) || detectedType.mime !== mimeType) {
            throw new _nestjs_microservices__rspack_import_2.RpcException({
                statusCode: 400,
                message: 'Only JPEG and PNG photos are allowed'
            });
        }
        const [year, month, day] = attendanceDate.split('-');
        const directory = (0,node_path__rspack_import_4.join)('attendances', year, month, day);
        const filename = `${(0,node_crypto__rspack_import_5.randomUUID)()}.${detectedType.ext}`;
        const relativePath = (0,node_path__rspack_import_4.join)(directory, filename);
        const absolutePath = this.resolveSafePath(relativePath);
        try {
            await (0,node_fs_promises__rspack_import_3.mkdir)((0,node_path__rspack_import_4.join)(this.uploadDir, directory), {
                recursive: true
            });
            await (0,node_fs_promises__rspack_import_3.writeFile)(absolutePath, buffer, {
                flag: 'wx'
            });
        } catch (error) {
            this.logger.error('Failed to save attendance photo');
            if (error.code !== 'EEXIST') {
                await this.deletePhoto(relativePath);
            }
            throw new _nestjs_microservices__rspack_import_2.RpcException({
                statusCode: 500,
                message: 'Failed to save attendance photo'
            });
        }
        return relativePath.replace(/\\/g, '/');
    }
    async deletePhoto(photoPath) {
        try {
            const absolutePath = this.resolveSafePath(photoPath);
            await (0,node_fs_promises__rspack_import_3.unlink)(absolutePath);
        } catch (error) {
            const fileError = error;
            if (fileError.code !== 'ENOENT') {
                this.logger.error('Failed to clean up attendance photo');
            }
        }
    }
    resolveSafePath(photoPath) {
        const absolutePath = (0,node_path__rspack_import_4.resolve)(this.uploadDir, photoPath);
        const relativePath = (0,node_path__rspack_import_4.relative)(this.uploadDir, absolutePath);
        if (!relativePath || relativePath === '..' || relativePath.startsWith(`..${node_path__rspack_import_4.sep}`) || (0,node_path__rspack_import_4.isAbsolute)(relativePath)) {
            throw new _nestjs_microservices__rspack_import_2.RpcException({
                statusCode: 400,
                message: 'Invalid photo path'
            });
        }
        return absolutePath;
    }
    constructor(configService){
        _define_property(this, "configService", void 0);
        _define_property(this, "logger", void 0);
        _define_property(this, "uploadDir", void 0);
        _define_property(this, "maxFileSize", void 0);
        this.configService = configService;
        this.logger = new _nestjs_common__rspack_import_0.Logger(PhotoStorageService.name);
        this.uploadDir = (0,node_path__rspack_import_4.resolve)(this.configService.get('UPLOAD_DIR', 'uploads'));
        this.maxFileSize = Number(this.configService.get('MAX_FILE_SIZE', 5242880));
        if (!Number.isSafeInteger(this.maxFileSize) || this.maxFileSize <= 0) {
            throw new Error('Invalid MAX_FILE_SIZE');
        }
    }
}
PhotoStorageService = _ts_decorate([
    (0,_nestjs_common__rspack_import_0.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _nestjs_config__rspack_import_1.ConfigService === "undefined" ? Object : _nestjs_config__rspack_import_1.ConfigService
    ])
], PhotoStorageService);


},
"./apps/attendance-service/src/utils/attendance-date.util.ts"(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  getJakartaDate: () => (getJakartaDate),
  getLastNDates: () => (getLastNDates)
});
function getJakartaDate(date = new Date()) {
    const formatter = new Intl.DateTimeFormat('en-CA', {
        timeZone: 'Asia/Jakarta',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
    });
    const parts = formatter.formatToParts(date);
    const year = parts.find((part)=>part.type === 'year').value;
    const month = parts.find((part)=>part.type === 'month').value;
    const day = parts.find((part)=>part.type === 'day').value;
    return `${year}-${month}-${day}`;
}
function getLastNDates(days, referenceDate = new Date()) {
    if (!Number.isSafeInteger(days) || days <= 0) {
        throw new Error('Days must be a positive integer');
    }
    const today = getJakartaDate(referenceDate);
    const [year, month, day] = today.split('-').map(Number);
    const dates = [];
    for(let i = days - 1; i >= 0; i--){
        const date = new Date(Date.UTC(year, month - 1, day - i));
        dates.push(date.toISOString().slice(0, 10));
    }
    return dates;
}


},
"./libs/common/src/common.module.ts"(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  CommonModule: () => (CommonModule)
});
/* import */ var _nestjs_common__rspack_import_0 = __webpack_require__("@nestjs/common");
/* import */ var _common_service_js__rspack_import_1 = __webpack_require__("./libs/common/src/common.service.ts");
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") {
        r = Reflect.decorate(decorators, target, key, desc);
    } else {
        for(var i = decorators.length - 1; i >= 0; i--){
            if (d = decorators[i]) {
                r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
            }
        }
    }
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}


class CommonModule {
}
CommonModule = _ts_decorate([
    (0,_nestjs_common__rspack_import_0.Module)({
        providers: [
            _common_service_js__rspack_import_1.CommonService
        ],
        exports: [
            _common_service_js__rspack_import_1.CommonService
        ]
    })
], CommonModule);


},
"./libs/common/src/common.service.ts"(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  CommonService: () => (CommonService)
});
/* import */ var _nestjs_common__rspack_import_0 = __webpack_require__("@nestjs/common");
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") {
        r = Reflect.decorate(decorators, target, key, desc);
    } else {
        for(var i = decorators.length - 1; i >= 0; i--){
            if (d = decorators[i]) {
                r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
            }
        }
    }
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}

class CommonService {
}
CommonService = _ts_decorate([
    (0,_nestjs_common__rspack_import_0.Injectable)()
], CommonService);


},
"./libs/common/src/dto/attendance/attendance-action-response.dto.ts"(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  AttendanceDetailResponseDto: () => (AttendanceDetailResponseDto),
  CreateAttendanceResponseDto: () => (CreateAttendanceResponseDto),
  TodayAttendanceResponseDto: () => (TodayAttendanceResponseDto)
});
/* import */ var _nestjs_swagger__rspack_import_0 = __webpack_require__("@nestjs/swagger");
/* import */ var _attendance_response_dto_js__rspack_import_1 = __webpack_require__("./libs/common/src/dto/attendance/attendance-response.dto.ts");
/* import */ var _attendance_with_employee_response_dto_js__rspack_import_2 = __webpack_require__("./libs/common/src/dto/attendance/attendance-with-employee-response.dto.ts");
function _define_property(obj, key, value) {
    if (key in obj) {
        Object.defineProperty(obj, key, {
            value: value,
            enumerable: true,
            configurable: true,
            writable: true
        });
    } else obj[key] = value;
    return obj;
}
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") {
        r = Reflect.decorate(decorators, target, key, desc);
    } else {
        for(var i = decorators.length - 1; i >= 0; i--){
            if (d = decorators[i]) {
                r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
            }
        }
    }
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
function _ts_metadata(metadataKey, metadataValue) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") {
        return Reflect.metadata(metadataKey, metadataValue);
    }
}



class CreateAttendanceResponseDto {
    constructor(){
        _define_property(this, "message", void 0);
        _define_property(this, "data", void 0);
    }
}
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        example: 'Attendance created successfully'
    }),
    _ts_metadata("design:type", String)
], CreateAttendanceResponseDto.prototype, "message", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        type: ()=>_attendance_response_dto_js__rspack_import_1.AttendanceResponseDto
    }),
    _ts_metadata("design:type", typeof _attendance_response_dto_js__rspack_import_1.AttendanceResponseDto === "undefined" ? Object : _attendance_response_dto_js__rspack_import_1.AttendanceResponseDto)
], CreateAttendanceResponseDto.prototype, "data", void 0);
class TodayAttendanceResponseDto {
    constructor(){
        _define_property(this, "attendanceDate", void 0);
        _define_property(this, "hasCheckedIn", void 0);
        _define_property(this, "status", void 0);
        _define_property(this, "data", void 0);
    }
}
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        type: String,
        format: 'date',
        example: '2026-12-05'
    }),
    _ts_metadata("design:type", String)
], TodayAttendanceResponseDto.prototype, "attendanceDate", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        example: true
    }),
    _ts_metadata("design:type", Boolean)
], TodayAttendanceResponseDto.prototype, "hasCheckedIn", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        enum: [
            'CHECKED_IN',
            'NOT_CHECKED_IN'
        ],
        example: 'CHECKED_IN'
    }),
    _ts_metadata("design:type", String)
], TodayAttendanceResponseDto.prototype, "status", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        type: ()=>_attendance_response_dto_js__rspack_import_1.AttendanceResponseDto,
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], TodayAttendanceResponseDto.prototype, "data", void 0);
class AttendanceDetailResponseDto {
    constructor(){
        _define_property(this, "data", void 0);
    }
}
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        type: ()=>_attendance_with_employee_response_dto_js__rspack_import_2.AttendanceWithEmployeeResponseDto
    }),
    _ts_metadata("design:type", typeof _attendance_with_employee_response_dto_js__rspack_import_2.AttendanceWithEmployeeResponseDto === "undefined" ? Object : _attendance_with_employee_response_dto_js__rspack_import_2.AttendanceWithEmployeeResponseDto)
], AttendanceDetailResponseDto.prototype, "data", void 0);


},
"./libs/common/src/dto/attendance/attendance-list-response.dto.ts"(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  AttendanceListResponseDto: () => (AttendanceListResponseDto),
  MyAttendanceListResponseDto: () => (MyAttendanceListResponseDto)
});
/* import */ var _nestjs_swagger__rspack_import_0 = __webpack_require__("@nestjs/swagger");
/* import */ var _attendance_response_dto_js__rspack_import_1 = __webpack_require__("./libs/common/src/dto/attendance/attendance-response.dto.ts");
/* import */ var _attendance_with_employee_response_dto_js__rspack_import_2 = __webpack_require__("./libs/common/src/dto/attendance/attendance-with-employee-response.dto.ts");
/* import */ var _employee_employee_list_response_dto_js__rspack_import_3 = __webpack_require__("./libs/common/src/dto/employee/employee-list-response.dto.ts");
function _define_property(obj, key, value) {
    if (key in obj) {
        Object.defineProperty(obj, key, {
            value: value,
            enumerable: true,
            configurable: true,
            writable: true
        });
    } else obj[key] = value;
    return obj;
}
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") {
        r = Reflect.decorate(decorators, target, key, desc);
    } else {
        for(var i = decorators.length - 1; i >= 0; i--){
            if (d = decorators[i]) {
                r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
            }
        }
    }
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
function _ts_metadata(metadataKey, metadataValue) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") {
        return Reflect.metadata(metadataKey, metadataValue);
    }
}




class MyAttendanceListResponseDto {
    constructor(){
        _define_property(this, "data", void 0);
        _define_property(this, "meta", void 0);
    }
}
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        type: [
            _attendance_response_dto_js__rspack_import_1.AttendanceResponseDto
        ]
    }),
    _ts_metadata("design:type", Array)
], MyAttendanceListResponseDto.prototype, "data", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        type: ()=>_employee_employee_list_response_dto_js__rspack_import_3.PaginationMetaDto
    }),
    _ts_metadata("design:type", typeof _employee_employee_list_response_dto_js__rspack_import_3.PaginationMetaDto === "undefined" ? Object : _employee_employee_list_response_dto_js__rspack_import_3.PaginationMetaDto)
], MyAttendanceListResponseDto.prototype, "meta", void 0);
class AttendanceListResponseDto {
    constructor(){
        _define_property(this, "data", void 0);
        _define_property(this, "meta", void 0);
    }
}
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        type: [
            _attendance_with_employee_response_dto_js__rspack_import_2.AttendanceWithEmployeeResponseDto
        ]
    }),
    _ts_metadata("design:type", Array)
], AttendanceListResponseDto.prototype, "data", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        type: ()=>_employee_employee_list_response_dto_js__rspack_import_3.PaginationMetaDto
    }),
    _ts_metadata("design:type", typeof _employee_employee_list_response_dto_js__rspack_import_3.PaginationMetaDto === "undefined" ? Object : _employee_employee_list_response_dto_js__rspack_import_3.PaginationMetaDto)
], AttendanceListResponseDto.prototype, "meta", void 0);


},
"./libs/common/src/dto/attendance/attendance-response.dto.ts"(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  AttendanceResponseDto: () => (AttendanceResponseDto)
});
/* import */ var _nestjs_swagger__rspack_import_0 = __webpack_require__("@nestjs/swagger");
function _define_property(obj, key, value) {
    if (key in obj) {
        Object.defineProperty(obj, key, {
            value: value,
            enumerable: true,
            configurable: true,
            writable: true
        });
    } else obj[key] = value;
    return obj;
}
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") {
        r = Reflect.decorate(decorators, target, key, desc);
    } else {
        for(var i = decorators.length - 1; i >= 0; i--){
            if (d = decorators[i]) {
                r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
            }
        }
    }
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
function _ts_metadata(metadataKey, metadataValue) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") {
        return Reflect.metadata(metadataKey, metadataValue);
    }
}

class AttendanceResponseDto {
    constructor(){
        _define_property(this, "id", void 0);
        _define_property(this, "employeeId", void 0);
        _define_property(this, "attendanceDate", void 0);
        _define_property(this, "checkIn", void 0);
        _define_property(this, "latitude", void 0);
        _define_property(this, "longitude", void 0);
        _define_property(this, "locationAccuracy", void 0);
        _define_property(this, "photoUrl", void 0);
        _define_property(this, "createdAt", void 0);
        _define_property(this, "updatedAt", void 0);
    }
}
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        description: 'Attendance primary key',
        example: 1
    }),
    _ts_metadata("design:type", Number)
], AttendanceResponseDto.prototype, "id", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        description: 'Employee primary key, not NIK',
        example: 1
    }),
    _ts_metadata("design:type", Number)
], AttendanceResponseDto.prototype, "employeeId", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        type: String,
        format: 'date',
        example: '2026-12-05'
    }),
    _ts_metadata("design:type", String)
], AttendanceResponseDto.prototype, "attendanceDate", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        type: String,
        format: 'date-time',
        example: '2026-12-05T01:00:00.000Z'
    }),
    _ts_metadata("design:type", typeof Date === "undefined" ? Object : Date)
], AttendanceResponseDto.prototype, "checkIn", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        example: -6.225432
    }),
    _ts_metadata("design:type", Number)
], AttendanceResponseDto.prototype, "latitude", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        example: 106.632145
    }),
    _ts_metadata("design:type", Number)
], AttendanceResponseDto.prototype, "longitude", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        description: 'Location accuracy in meters',
        example: 15
    }),
    _ts_metadata("design:type", Number)
], AttendanceResponseDto.prototype, "locationAccuracy", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        description: 'Protected attendance photo endpoint',
        example: '/api/attendances/1/photo'
    }),
    _ts_metadata("design:type", String)
], AttendanceResponseDto.prototype, "photoUrl", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        type: String,
        format: 'date-time',
        example: '2026-12-05T01:00:00.000Z'
    }),
    _ts_metadata("design:type", typeof Date === "undefined" ? Object : Date)
], AttendanceResponseDto.prototype, "createdAt", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        type: String,
        format: 'date-time',
        example: '2026-12-05T01:00:00.000Z'
    }),
    _ts_metadata("design:type", typeof Date === "undefined" ? Object : Date)
], AttendanceResponseDto.prototype, "updatedAt", void 0);


},
"./libs/common/src/dto/attendance/attendance-with-employee-response.dto.ts"(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  AttendanceEmployeeDto: () => (AttendanceEmployeeDto),
  AttendanceWithEmployeeResponseDto: () => (AttendanceWithEmployeeResponseDto)
});
/* import */ var _nestjs_swagger__rspack_import_0 = __webpack_require__("@nestjs/swagger");
/* import */ var _attendance_response_dto_js__rspack_import_1 = __webpack_require__("./libs/common/src/dto/attendance/attendance-response.dto.ts");
function _define_property(obj, key, value) {
    if (key in obj) {
        Object.defineProperty(obj, key, {
            value: value,
            enumerable: true,
            configurable: true,
            writable: true
        });
    } else obj[key] = value;
    return obj;
}
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") {
        r = Reflect.decorate(decorators, target, key, desc);
    } else {
        for(var i = decorators.length - 1; i >= 0; i--){
            if (d = decorators[i]) {
                r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
            }
        }
    }
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
function _ts_metadata(metadataKey, metadataValue) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") {
        return Reflect.metadata(metadataKey, metadataValue);
    }
}


class AttendanceEmployeeDto {
    constructor(){
        _define_property(this, "id", void 0);
        _define_property(this, "userId", void 0);
        _define_property(this, "employeeId", void 0);
        _define_property(this, "fullName", void 0);
        _define_property(this, "email", void 0);
        _define_property(this, "department", void 0);
        _define_property(this, "position", void 0);
        _define_property(this, "isActive", void 0);
    }
}
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        example: 1
    }),
    _ts_metadata("design:type", Number)
], AttendanceEmployeeDto.prototype, "id", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        example: 2
    }),
    _ts_metadata("design:type", Number)
], AttendanceEmployeeDto.prototype, "userId", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        example: 'EMP001'
    }),
    _ts_metadata("design:type", String)
], AttendanceEmployeeDto.prototype, "employeeId", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        example: 'Budi Santoso'
    }),
    _ts_metadata("design:type", String)
], AttendanceEmployeeDto.prototype, "fullName", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        example: 'budi@worktrack.test'
    }),
    _ts_metadata("design:type", String)
], AttendanceEmployeeDto.prototype, "email", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        example: 'IT'
    }),
    _ts_metadata("design:type", String)
], AttendanceEmployeeDto.prototype, "department", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        example: 'Software Engineer'
    }),
    _ts_metadata("design:type", String)
], AttendanceEmployeeDto.prototype, "position", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        example: true
    }),
    _ts_metadata("design:type", Boolean)
], AttendanceEmployeeDto.prototype, "isActive", void 0);
class AttendanceWithEmployeeResponseDto extends _attendance_response_dto_js__rspack_import_1.AttendanceResponseDto {
    constructor(...args){
        super(...args), _define_property(this, "employee", void 0);
    }
}
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        type: ()=>AttendanceEmployeeDto
    }),
    _ts_metadata("design:type", typeof AttendanceEmployeeDto === "undefined" ? Object : AttendanceEmployeeDto)
], AttendanceWithEmployeeResponseDto.prototype, "employee", void 0);


},
"./libs/common/src/dto/attendance/create-attendance.dto.ts"(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  CreateAttendanceDto: () => (CreateAttendanceDto)
});
/* import */ var class_validator__rspack_import_0 = __webpack_require__("class-validator");
/* import */ var class_transformer__rspack_import_1 = __webpack_require__("class-transformer");
/* import */ var _nestjs_swagger__rspack_import_2 = __webpack_require__("@nestjs/swagger");
function _define_property(obj, key, value) {
    if (key in obj) {
        Object.defineProperty(obj, key, {
            value: value,
            enumerable: true,
            configurable: true,
            writable: true
        });
    } else obj[key] = value;
    return obj;
}
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") {
        r = Reflect.decorate(decorators, target, key, desc);
    } else {
        for(var i = decorators.length - 1; i >= 0; i--){
            if (d = decorators[i]) {
                r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
            }
        }
    }
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
function _ts_metadata(metadataKey, metadataValue) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") {
        return Reflect.metadata(metadataKey, metadataValue);
    }
}



class CreateAttendanceDto {
    constructor(){
        _define_property(this, "latitude", void 0);
        _define_property(this, "longitude", void 0);
        _define_property(this, "locationAccuracy", void 0);
    }
}
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_2.ApiProperty)({
        description: 'Employee latitude',
        example: -6.225432,
        minimum: -90,
        maximum: 90
    }),
    (0,class_transformer__rspack_import_1.Transform)(({ value })=>typeof value === 'string' && value.trim() !== '' ? Number(value) : value),
    (0,class_validator__rspack_import_0.IsNotEmpty)(),
    (0,class_validator__rspack_import_0.IsNumber)({
        allowNaN: false,
        allowInfinity: false
    }),
    (0,class_validator__rspack_import_0.Min)(-90),
    (0,class_validator__rspack_import_0.Max)(90),
    _ts_metadata("design:type", Number)
], CreateAttendanceDto.prototype, "latitude", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_2.ApiProperty)({
        description: 'Employee longitude',
        example: 106.632145,
        minimum: -180,
        maximum: 180
    }),
    (0,class_transformer__rspack_import_1.Transform)(({ value })=>typeof value === 'string' && value.trim() !== '' ? Number(value) : value),
    (0,class_validator__rspack_import_0.IsNotEmpty)(),
    (0,class_validator__rspack_import_0.IsNumber)({
        allowNaN: false,
        allowInfinity: false
    }),
    (0,class_validator__rspack_import_0.Min)(-180),
    (0,class_validator__rspack_import_0.Max)(180),
    _ts_metadata("design:type", Number)
], CreateAttendanceDto.prototype, "longitude", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_2.ApiProperty)({
        description: 'Location accuracy in meters',
        example: 15,
        minimum: 0
    }),
    (0,class_transformer__rspack_import_1.Transform)(({ value })=>typeof value === 'string' && value.trim() !== '' ? Number(value) : value),
    (0,class_validator__rspack_import_0.IsNotEmpty)(),
    (0,class_validator__rspack_import_0.IsNumber)({
        allowNaN: false,
        allowInfinity: false
    }),
    (0,class_validator__rspack_import_0.Min)(0),
    _ts_metadata("design:type", Number)
], CreateAttendanceDto.prototype, "locationAccuracy", void 0);


},
"./libs/common/src/dto/attendance/query-attendance.dto.ts"(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  QueryAttendanceDto: () => (QueryAttendanceDto)
});
/* import */ var class_validator__rspack_import_0 = __webpack_require__("class-validator");
/* import */ var _nestjs_swagger__rspack_import_1 = __webpack_require__("@nestjs/swagger");
/* import */ var _query_my_attendance_dto_js__rspack_import_2 = __webpack_require__("./libs/common/src/dto/attendance/query-my-attendance.dto.ts");
function _define_property(obj, key, value) {
    if (key in obj) {
        Object.defineProperty(obj, key, {
            value: value,
            enumerable: true,
            configurable: true,
            writable: true
        });
    } else obj[key] = value;
    return obj;
}
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") {
        r = Reflect.decorate(decorators, target, key, desc);
    } else {
        for(var i = decorators.length - 1; i >= 0; i--){
            if (d = decorators[i]) {
                r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
            }
        }
    }
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
function _ts_metadata(metadataKey, metadataValue) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") {
        return Reflect.metadata(metadataKey, metadataValue);
    }
}



class QueryAttendanceDto extends _query_my_attendance_dto_js__rspack_import_2.QueryMyAttendanceDto {
    constructor(...args){
        super(...args), _define_property(this, "search", void 0), _define_property(this, "department", void 0), _define_property(this, "employeeId", void 0);
    }
}
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_1.ApiPropertyOptional)({
        description: 'Search by employee name, NIK, or email',
        example: 'Budi',
        maxLength: 150
    }),
    (0,class_validator__rspack_import_0.IsOptional)(),
    (0,class_validator__rspack_import_0.IsString)(),
    (0,class_validator__rspack_import_0.MaxLength)(150),
    _ts_metadata("design:type", String)
], QueryAttendanceDto.prototype, "search", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_1.ApiPropertyOptional)({
        description: 'Filter by employee department',
        example: 'IT',
        maxLength: 100
    }),
    (0,class_validator__rspack_import_0.IsOptional)(),
    (0,class_validator__rspack_import_0.IsString)(),
    (0,class_validator__rspack_import_0.MaxLength)(100),
    _ts_metadata("design:type", String)
], QueryAttendanceDto.prototype, "department", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_1.ApiPropertyOptional)({
        description: 'Filter by employee ID (NIK)',
        example: 'EMP001',
        maxLength: 30
    }),
    (0,class_validator__rspack_import_0.IsOptional)(),
    (0,class_validator__rspack_import_0.IsString)(),
    (0,class_validator__rspack_import_0.MaxLength)(30),
    _ts_metadata("design:type", String)
], QueryAttendanceDto.prototype, "employeeId", void 0);


},
"./libs/common/src/dto/attendance/query-my-attendance.dto.ts"(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  QueryMyAttendanceDto: () => (QueryMyAttendanceDto)
});
/* import */ var class_validator__rspack_import_0 = __webpack_require__("class-validator");
/* import */ var class_transformer__rspack_import_1 = __webpack_require__("class-transformer");
/* import */ var _nestjs_swagger__rspack_import_2 = __webpack_require__("@nestjs/swagger");
function _define_property(obj, key, value) {
    if (key in obj) {
        Object.defineProperty(obj, key, {
            value: value,
            enumerable: true,
            configurable: true,
            writable: true
        });
    } else obj[key] = value;
    return obj;
}
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") {
        r = Reflect.decorate(decorators, target, key, desc);
    } else {
        for(var i = decorators.length - 1; i >= 0; i--){
            if (d = decorators[i]) {
                r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
            }
        }
    }
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
function _ts_metadata(metadataKey, metadataValue) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") {
        return Reflect.metadata(metadataKey, metadataValue);
    }
}



class QueryMyAttendanceDto {
    constructor(){
        _define_property(this, "page", 1);
        _define_property(this, "limit", 10);
        _define_property(this, "startDate", void 0);
        _define_property(this, "endDate", void 0);
    }
}
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_2.ApiPropertyOptional)({
        description: 'Page number',
        example: 1,
        default: 1,
        minimum: 1
    }),
    (0,class_validator__rspack_import_0.IsOptional)(),
    (0,class_transformer__rspack_import_1.Type)(()=>Number),
    (0,class_validator__rspack_import_0.IsInt)(),
    (0,class_validator__rspack_import_0.Min)(1),
    _ts_metadata("design:type", Number)
], QueryMyAttendanceDto.prototype, "page", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_2.ApiPropertyOptional)({
        description: 'Number of records per page',
        example: 10,
        default: 10,
        minimum: 1,
        maximum: 100
    }),
    (0,class_validator__rspack_import_0.IsOptional)(),
    (0,class_transformer__rspack_import_1.Type)(()=>Number),
    (0,class_validator__rspack_import_0.IsInt)(),
    (0,class_validator__rspack_import_0.Min)(1),
    (0,class_validator__rspack_import_0.Max)(100),
    _ts_metadata("design:type", Number)
], QueryMyAttendanceDto.prototype, "limit", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_2.ApiPropertyOptional)({
        description: 'Start date',
        example: '2026-12-01',
        type: String,
        format: 'date'
    }),
    (0,class_validator__rspack_import_0.IsOptional)(),
    (0,class_validator__rspack_import_0.IsDateString)({
        strict: true
    }),
    (0,class_validator__rspack_import_0.Matches)(/^\d{4}-\d{2}-\d{2}$/),
    _ts_metadata("design:type", String)
], QueryMyAttendanceDto.prototype, "startDate", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_2.ApiPropertyOptional)({
        description: 'End date',
        example: '2026-12-31',
        type: String,
        format: 'date'
    }),
    (0,class_validator__rspack_import_0.IsOptional)(),
    (0,class_validator__rspack_import_0.IsDateString)({
        strict: true
    }),
    (0,class_validator__rspack_import_0.Matches)(/^\d{4}-\d{2}-\d{2}$/),
    _ts_metadata("design:type", String)
], QueryMyAttendanceDto.prototype, "endDate", void 0);


},
"./libs/common/src/dto/auth/login-response.dto.ts"(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  LoginResponseDto: () => (LoginResponseDto),
  LoginUserDto: () => (LoginUserDto)
});
/* import */ var _nestjs_swagger__rspack_import_0 = __webpack_require__("@nestjs/swagger");
/* import */ var _enum_user_role_enum_js__rspack_import_1 = __webpack_require__("./libs/common/src/enum/user-role-enum.ts");
function _define_property(obj, key, value) {
    if (key in obj) {
        Object.defineProperty(obj, key, {
            value: value,
            enumerable: true,
            configurable: true,
            writable: true
        });
    } else obj[key] = value;
    return obj;
}
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") {
        r = Reflect.decorate(decorators, target, key, desc);
    } else {
        for(var i = decorators.length - 1; i >= 0; i--){
            if (d = decorators[i]) {
                r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
            }
        }
    }
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
function _ts_metadata(metadataKey, metadataValue) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") {
        return Reflect.metadata(metadataKey, metadataValue);
    }
}


class LoginUserDto {
    constructor(){
        _define_property(this, "id", void 0);
        _define_property(this, "employeeId", void 0);
        _define_property(this, "email", void 0);
        _define_property(this, "role", void 0);
        _define_property(this, "fullName", void 0);
    }
}
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        example: 2
    }),
    _ts_metadata("design:type", Number)
], LoginUserDto.prototype, "id", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        example: 'EMP001'
    }),
    _ts_metadata("design:type", String)
], LoginUserDto.prototype, "employeeId", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        example: 'budi@worktrack.test'
    }),
    _ts_metadata("design:type", String)
], LoginUserDto.prototype, "email", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        enum: _enum_user_role_enum_js__rspack_import_1.UserRole,
        example: _enum_user_role_enum_js__rspack_import_1.UserRole.EMPLOYEE
    }),
    _ts_metadata("design:type", typeof _enum_user_role_enum_js__rspack_import_1.UserRole === "undefined" ? Object : _enum_user_role_enum_js__rspack_import_1.UserRole)
], LoginUserDto.prototype, "role", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        type: String,
        example: 'Budi Santoso',
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], LoginUserDto.prototype, "fullName", void 0);
class LoginResponseDto {
    constructor(){
        _define_property(this, "message", void 0);
        _define_property(this, "accessToken", void 0);
        _define_property(this, "tokenType", void 0);
        _define_property(this, "user", void 0);
    }
}
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        example: 'Login successful'
    }),
    _ts_metadata("design:type", String)
], LoginResponseDto.prototype, "message", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        description: 'JWT access token',
        example: '<JWT_ACCESS_TOKEN>'
    }),
    _ts_metadata("design:type", String)
], LoginResponseDto.prototype, "accessToken", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        example: 'Bearer'
    }),
    _ts_metadata("design:type", String)
], LoginResponseDto.prototype, "tokenType", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        type: ()=>LoginUserDto
    }),
    _ts_metadata("design:type", typeof LoginUserDto === "undefined" ? Object : LoginUserDto)
], LoginResponseDto.prototype, "user", void 0);


},
"./libs/common/src/dto/auth/login.dto.ts"(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  LoginDto: () => (LoginDto)
});
/* import */ var class_validator__rspack_import_0 = __webpack_require__("class-validator");
/* import */ var _nestjs_swagger__rspack_import_1 = __webpack_require__("@nestjs/swagger");
function _define_property(obj, key, value) {
    if (key in obj) {
        Object.defineProperty(obj, key, {
            value: value,
            enumerable: true,
            configurable: true,
            writable: true
        });
    } else obj[key] = value;
    return obj;
}
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") {
        r = Reflect.decorate(decorators, target, key, desc);
    } else {
        for(var i = decorators.length - 1; i >= 0; i--){
            if (d = decorators[i]) {
                r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
            }
        }
    }
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
function _ts_metadata(metadataKey, metadataValue) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") {
        return Reflect.metadata(metadataKey, metadataValue);
    }
}


class LoginDto {
    constructor(){
        _define_property(this, "username", void 0);
        _define_property(this, "password", void 0);
    }
}
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_1.ApiProperty)({
        description: 'Employee ID (NIK) or email address',
        example: 'EMP001',
        maxLength: 150
    }),
    (0,class_validator__rspack_import_0.IsString)(),
    (0,class_validator__rspack_import_0.IsNotEmpty)(),
    (0,class_validator__rspack_import_0.MaxLength)(150),
    _ts_metadata("design:type", String)
], LoginDto.prototype, "username", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_1.ApiProperty)({
        description: 'Account password',
        example: 'EmployeeDemo123!',
        maxLength: 72,
        format: 'password',
        writeOnly: true
    }),
    (0,class_validator__rspack_import_0.IsString)(),
    (0,class_validator__rspack_import_0.IsNotEmpty)(),
    (0,class_validator__rspack_import_0.MaxLength)(72),
    _ts_metadata("design:type", String)
], LoginDto.prototype, "password", void 0);


},
"./libs/common/src/dto/auth/profile-response.dto.ts"(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  EmployeeProfileDto: () => (EmployeeProfileDto),
  ProfileResponseDto: () => (ProfileResponseDto)
});
/* import */ var _nestjs_swagger__rspack_import_0 = __webpack_require__("@nestjs/swagger");
/* import */ var _enum_user_role_enum_js__rspack_import_1 = __webpack_require__("./libs/common/src/enum/user-role-enum.ts");
function _define_property(obj, key, value) {
    if (key in obj) {
        Object.defineProperty(obj, key, {
            value: value,
            enumerable: true,
            configurable: true,
            writable: true
        });
    } else obj[key] = value;
    return obj;
}
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") {
        r = Reflect.decorate(decorators, target, key, desc);
    } else {
        for(var i = decorators.length - 1; i >= 0; i--){
            if (d = decorators[i]) {
                r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
            }
        }
    }
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
function _ts_metadata(metadataKey, metadataValue) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") {
        return Reflect.metadata(metadataKey, metadataValue);
    }
}


class EmployeeProfileDto {
    constructor(){
        _define_property(this, "id", void 0);
        _define_property(this, "fullName", void 0);
        _define_property(this, "department", void 0);
        _define_property(this, "position", void 0);
        _define_property(this, "phone", void 0);
    }
}
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        example: 1
    }),
    _ts_metadata("design:type", Number)
], EmployeeProfileDto.prototype, "id", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        example: 'Budi Santoso'
    }),
    _ts_metadata("design:type", String)
], EmployeeProfileDto.prototype, "fullName", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        example: 'IT'
    }),
    _ts_metadata("design:type", String)
], EmployeeProfileDto.prototype, "department", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        example: 'Software Engineer'
    }),
    _ts_metadata("design:type", String)
], EmployeeProfileDto.prototype, "position", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        type: String,
        example: '081234567890',
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], EmployeeProfileDto.prototype, "phone", void 0);
class ProfileResponseDto {
    constructor(){
        _define_property(this, "id", void 0);
        _define_property(this, "employeeId", void 0);
        _define_property(this, "email", void 0);
        _define_property(this, "role", void 0);
        _define_property(this, "isActive", void 0);
        _define_property(this, "employee", void 0);
        _define_property(this, "createdAt", void 0);
        _define_property(this, "updatedAt", void 0);
    }
}
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        example: 2
    }),
    _ts_metadata("design:type", Number)
], ProfileResponseDto.prototype, "id", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        example: 'EMP001'
    }),
    _ts_metadata("design:type", String)
], ProfileResponseDto.prototype, "employeeId", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        example: 'budi@worktrack.test'
    }),
    _ts_metadata("design:type", String)
], ProfileResponseDto.prototype, "email", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        enum: _enum_user_role_enum_js__rspack_import_1.UserRole,
        example: _enum_user_role_enum_js__rspack_import_1.UserRole.EMPLOYEE
    }),
    _ts_metadata("design:type", typeof _enum_user_role_enum_js__rspack_import_1.UserRole === "undefined" ? Object : _enum_user_role_enum_js__rspack_import_1.UserRole)
], ProfileResponseDto.prototype, "role", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        example: true
    }),
    _ts_metadata("design:type", Boolean)
], ProfileResponseDto.prototype, "isActive", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        type: ()=>EmployeeProfileDto,
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], ProfileResponseDto.prototype, "employee", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        type: String,
        format: 'date-time',
        example: '2026-12-05T01:00:00.000Z'
    }),
    _ts_metadata("design:type", typeof Date === "undefined" ? Object : Date)
], ProfileResponseDto.prototype, "createdAt", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        type: String,
        format: 'date-time',
        example: '2026-12-05T01:00:00.000Z'
    }),
    _ts_metadata("design:type", typeof Date === "undefined" ? Object : Date)
], ProfileResponseDto.prototype, "updatedAt", void 0);


},
"./libs/common/src/dto/dashboard/dashboard-attendance.dto.ts"(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  DashboardAttendanceDto: () => (DashboardAttendanceDto)
});
/* import */ var _nestjs_swagger__rspack_import_0 = __webpack_require__("@nestjs/swagger");
function _define_property(obj, key, value) {
    if (key in obj) {
        Object.defineProperty(obj, key, {
            value: value,
            enumerable: true,
            configurable: true,
            writable: true
        });
    } else obj[key] = value;
    return obj;
}
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") {
        r = Reflect.decorate(decorators, target, key, desc);
    } else {
        for(var i = decorators.length - 1; i >= 0; i--){
            if (d = decorators[i]) {
                r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
            }
        }
    }
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
function _ts_metadata(metadataKey, metadataValue) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") {
        return Reflect.metadata(metadataKey, metadataValue);
    }
}

class DashboardAttendanceDto {
    constructor(){
        _define_property(this, "id", void 0);
        _define_property(this, "employeeId", void 0);
        _define_property(this, "attendanceDate", void 0);
        _define_property(this, "checkIn", void 0);
        _define_property(this, "photoUrl", void 0);
        _define_property(this, "createdAt", void 0);
        _define_property(this, "updatedAt", void 0);
    }
}
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        example: 1
    }),
    _ts_metadata("design:type", Number)
], DashboardAttendanceDto.prototype, "id", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        description: 'Employee primary key',
        example: 1
    }),
    _ts_metadata("design:type", Number)
], DashboardAttendanceDto.prototype, "employeeId", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        type: String,
        format: 'date',
        example: '2026-12-05'
    }),
    _ts_metadata("design:type", String)
], DashboardAttendanceDto.prototype, "attendanceDate", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        type: String,
        format: 'date-time',
        example: '2026-12-05T01:00:00.000Z'
    }),
    _ts_metadata("design:type", typeof Date === "undefined" ? Object : Date)
], DashboardAttendanceDto.prototype, "checkIn", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        example: '/api/attendances/1/photo'
    }),
    _ts_metadata("design:type", String)
], DashboardAttendanceDto.prototype, "photoUrl", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        type: String,
        format: 'date-time',
        example: '2026-12-05T01:00:00.000Z'
    }),
    _ts_metadata("design:type", typeof Date === "undefined" ? Object : Date)
], DashboardAttendanceDto.prototype, "createdAt", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        type: String,
        format: 'date-time',
        example: '2026-12-05T01:00:00.000Z'
    }),
    _ts_metadata("design:type", typeof Date === "undefined" ? Object : Date)
], DashboardAttendanceDto.prototype, "updatedAt", void 0);


},
"./libs/common/src/dto/dashboard/employee-dashboard-response.dto.ts"(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  DashboardEmployeeDto: () => (DashboardEmployeeDto),
  EmployeeDashboardResponseDto: () => (EmployeeDashboardResponseDto),
  EmployeeDashboardSummaryDto: () => (EmployeeDashboardSummaryDto)
});
/* import */ var _nestjs_swagger__rspack_import_0 = __webpack_require__("@nestjs/swagger");
/* import */ var _dashboard_attendance_dto_js__rspack_import_1 = __webpack_require__("./libs/common/src/dto/dashboard/dashboard-attendance.dto.ts");
function _define_property(obj, key, value) {
    if (key in obj) {
        Object.defineProperty(obj, key, {
            value: value,
            enumerable: true,
            configurable: true,
            writable: true
        });
    } else obj[key] = value;
    return obj;
}
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") {
        r = Reflect.decorate(decorators, target, key, desc);
    } else {
        for(var i = decorators.length - 1; i >= 0; i--){
            if (d = decorators[i]) {
                r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
            }
        }
    }
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
function _ts_metadata(metadataKey, metadataValue) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") {
        return Reflect.metadata(metadataKey, metadataValue);
    }
}


class DashboardEmployeeDto {
    constructor(){
        _define_property(this, "id", void 0);
        _define_property(this, "employeeId", void 0);
        _define_property(this, "fullName", void 0);
        _define_property(this, "department", void 0);
        _define_property(this, "position", void 0);
    }
}
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        example: 1
    }),
    _ts_metadata("design:type", Number)
], DashboardEmployeeDto.prototype, "id", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        example: 'EMP001'
    }),
    _ts_metadata("design:type", String)
], DashboardEmployeeDto.prototype, "employeeId", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        example: 'Budi Santoso'
    }),
    _ts_metadata("design:type", String)
], DashboardEmployeeDto.prototype, "fullName", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        example: 'IT'
    }),
    _ts_metadata("design:type", String)
], DashboardEmployeeDto.prototype, "department", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        example: 'Software Engineer'
    }),
    _ts_metadata("design:type", String)
], DashboardEmployeeDto.prototype, "position", void 0);
class EmployeeDashboardSummaryDto {
    constructor(){
        _define_property(this, "hasCheckedIn", void 0);
        _define_property(this, "status", void 0);
        _define_property(this, "checkIn", void 0);
        _define_property(this, "monthlyAttendance", void 0);
        _define_property(this, "lastAttendanceDate", void 0);
    }
}
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        example: true
    }),
    _ts_metadata("design:type", Boolean)
], EmployeeDashboardSummaryDto.prototype, "hasCheckedIn", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        enum: [
            'CHECKED_IN',
            'NOT_CHECKED_IN'
        ],
        example: 'CHECKED_IN'
    }),
    _ts_metadata("design:type", String)
], EmployeeDashboardSummaryDto.prototype, "status", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        type: String,
        format: 'date-time',
        nullable: true,
        example: '2026-12-05T01:00:00.000Z'
    }),
    _ts_metadata("design:type", Object)
], EmployeeDashboardSummaryDto.prototype, "checkIn", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        description: 'Total attendance in the current month',
        example: 5,
        minimum: 0
    }),
    _ts_metadata("design:type", Number)
], EmployeeDashboardSummaryDto.prototype, "monthlyAttendance", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        type: String,
        format: 'date',
        nullable: true,
        example: '2026-12-05'
    }),
    _ts_metadata("design:type", Object)
], EmployeeDashboardSummaryDto.prototype, "lastAttendanceDate", void 0);
class EmployeeDashboardResponseDto {
    constructor(){
        _define_property(this, "employee", void 0);
        _define_property(this, "attendanceDate", void 0);
        _define_property(this, "summary", void 0);
        _define_property(this, "todayAttendance", void 0);
        _define_property(this, "recentAttendances", void 0);
    }
}
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        type: ()=>DashboardEmployeeDto
    }),
    _ts_metadata("design:type", typeof DashboardEmployeeDto === "undefined" ? Object : DashboardEmployeeDto)
], EmployeeDashboardResponseDto.prototype, "employee", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        type: String,
        format: 'date',
        example: '2026-12-05'
    }),
    _ts_metadata("design:type", String)
], EmployeeDashboardResponseDto.prototype, "attendanceDate", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        type: ()=>EmployeeDashboardSummaryDto
    }),
    _ts_metadata("design:type", typeof EmployeeDashboardSummaryDto === "undefined" ? Object : EmployeeDashboardSummaryDto)
], EmployeeDashboardResponseDto.prototype, "summary", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        type: ()=>_dashboard_attendance_dto_js__rspack_import_1.DashboardAttendanceDto,
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], EmployeeDashboardResponseDto.prototype, "todayAttendance", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        type: [
            _dashboard_attendance_dto_js__rspack_import_1.DashboardAttendanceDto
        ],
        description: 'Latest five attendance records',
        maxItems: 5
    }),
    _ts_metadata("design:type", Array)
], EmployeeDashboardResponseDto.prototype, "recentAttendances", void 0);


},
"./libs/common/src/dto/dashboard/hrd-dashboard-response.dto.ts"(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  AttendanceTrendDto: () => (AttendanceTrendDto),
  DepartmentSummaryDto: () => (DepartmentSummaryDto),
  HrdDashboardResponseDto: () => (HrdDashboardResponseDto),
  HrdDashboardSummaryDto: () => (HrdDashboardSummaryDto),
  HrdRecentAttendanceDto: () => (HrdRecentAttendanceDto)
});
/* import */ var _nestjs_swagger__rspack_import_0 = __webpack_require__("@nestjs/swagger");
/* import */ var _employee_dashboard_response_dto_js__rspack_import_1 = __webpack_require__("./libs/common/src/dto/dashboard/employee-dashboard-response.dto.ts");
function _define_property(obj, key, value) {
    if (key in obj) {
        Object.defineProperty(obj, key, {
            value: value,
            enumerable: true,
            configurable: true,
            writable: true
        });
    } else obj[key] = value;
    return obj;
}
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") {
        r = Reflect.decorate(decorators, target, key, desc);
    } else {
        for(var i = decorators.length - 1; i >= 0; i--){
            if (d = decorators[i]) {
                r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
            }
        }
    }
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
function _ts_metadata(metadataKey, metadataValue) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") {
        return Reflect.metadata(metadataKey, metadataValue);
    }
}


class HrdDashboardSummaryDto {
    constructor(){
        _define_property(this, "totalEmployees", void 0);
        _define_property(this, "activeEmployees", void 0);
        _define_property(this, "inactiveEmployees", void 0);
        _define_property(this, "checkedInToday", void 0);
        _define_property(this, "notCheckedInToday", void 0);
        _define_property(this, "attendanceRate", void 0);
    }
}
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        example: 5,
        minimum: 0
    }),
    _ts_metadata("design:type", Number)
], HrdDashboardSummaryDto.prototype, "totalEmployees", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        example: 4,
        minimum: 0
    }),
    _ts_metadata("design:type", Number)
], HrdDashboardSummaryDto.prototype, "activeEmployees", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        example: 1,
        minimum: 0
    }),
    _ts_metadata("design:type", Number)
], HrdDashboardSummaryDto.prototype, "inactiveEmployees", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        example: 3,
        minimum: 0
    }),
    _ts_metadata("design:type", Number)
], HrdDashboardSummaryDto.prototype, "checkedInToday", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        example: 1,
        minimum: 0
    }),
    _ts_metadata("design:type", Number)
], HrdDashboardSummaryDto.prototype, "notCheckedInToday", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        description: 'Attendance percentage of active employees',
        example: 75,
        minimum: 0,
        maximum: 100
    }),
    _ts_metadata("design:type", Number)
], HrdDashboardSummaryDto.prototype, "attendanceRate", void 0);
class AttendanceTrendDto {
    constructor(){
        _define_property(this, "date", void 0);
        _define_property(this, "total", void 0);
    }
}
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        type: String,
        format: 'date',
        example: '2026-12-05'
    }),
    _ts_metadata("design:type", String)
], AttendanceTrendDto.prototype, "date", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        example: 3,
        minimum: 0
    }),
    _ts_metadata("design:type", Number)
], AttendanceTrendDto.prototype, "total", void 0);
class DepartmentSummaryDto {
    constructor(){
        _define_property(this, "department", void 0);
        _define_property(this, "totalEmployees", void 0);
        _define_property(this, "checkedIn", void 0);
        _define_property(this, "notCheckedIn", void 0);
        _define_property(this, "attendanceRate", void 0);
    }
}
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        example: 'IT'
    }),
    _ts_metadata("design:type", String)
], DepartmentSummaryDto.prototype, "department", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        example: 2,
        minimum: 0
    }),
    _ts_metadata("design:type", Number)
], DepartmentSummaryDto.prototype, "totalEmployees", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        example: 2,
        minimum: 0
    }),
    _ts_metadata("design:type", Number)
], DepartmentSummaryDto.prototype, "checkedIn", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        example: 0,
        minimum: 0
    }),
    _ts_metadata("design:type", Number)
], DepartmentSummaryDto.prototype, "notCheckedIn", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        example: 100,
        minimum: 0,
        maximum: 100
    }),
    _ts_metadata("design:type", Number)
], DepartmentSummaryDto.prototype, "attendanceRate", void 0);
class HrdRecentAttendanceDto {
    constructor(){
        _define_property(this, "id", void 0);
        _define_property(this, "attendanceDate", void 0);
        _define_property(this, "checkIn", void 0);
        _define_property(this, "photoUrl", void 0);
        _define_property(this, "employee", void 0);
    }
}
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        example: 1
    }),
    _ts_metadata("design:type", Number)
], HrdRecentAttendanceDto.prototype, "id", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        type: String,
        format: 'date',
        example: '2026-12-05'
    }),
    _ts_metadata("design:type", String)
], HrdRecentAttendanceDto.prototype, "attendanceDate", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        type: String,
        format: 'date-time',
        example: '2026-12-05T01:00:00.000Z'
    }),
    _ts_metadata("design:type", typeof Date === "undefined" ? Object : Date)
], HrdRecentAttendanceDto.prototype, "checkIn", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        example: '/api/attendances/1/photo'
    }),
    _ts_metadata("design:type", String)
], HrdRecentAttendanceDto.prototype, "photoUrl", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        type: ()=>_employee_dashboard_response_dto_js__rspack_import_1.DashboardEmployeeDto
    }),
    _ts_metadata("design:type", typeof _employee_dashboard_response_dto_js__rspack_import_1.DashboardEmployeeDto === "undefined" ? Object : _employee_dashboard_response_dto_js__rspack_import_1.DashboardEmployeeDto)
], HrdRecentAttendanceDto.prototype, "employee", void 0);
class HrdDashboardResponseDto {
    constructor(){
        _define_property(this, "attendanceDate", void 0);
        _define_property(this, "summary", void 0);
        _define_property(this, "attendanceTrend", void 0);
        _define_property(this, "departmentSummary", void 0);
        _define_property(this, "recentAttendances", void 0);
    }
}
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        type: String,
        format: 'date',
        example: '2026-12-05'
    }),
    _ts_metadata("design:type", String)
], HrdDashboardResponseDto.prototype, "attendanceDate", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        type: ()=>HrdDashboardSummaryDto
    }),
    _ts_metadata("design:type", typeof HrdDashboardSummaryDto === "undefined" ? Object : HrdDashboardSummaryDto)
], HrdDashboardResponseDto.prototype, "summary", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        type: [
            AttendanceTrendDto
        ],
        description: 'Attendance trend for the last seven days',
        minItems: 7,
        maxItems: 7
    }),
    _ts_metadata("design:type", Array)
], HrdDashboardResponseDto.prototype, "attendanceTrend", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        type: [
            DepartmentSummaryDto
        ],
        description: 'Today attendance summary by department'
    }),
    _ts_metadata("design:type", Array)
], HrdDashboardResponseDto.prototype, "departmentSummary", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        type: [
            HrdRecentAttendanceDto
        ],
        description: 'Latest five attendance records today',
        maxItems: 5
    }),
    _ts_metadata("design:type", Array)
], HrdDashboardResponseDto.prototype, "recentAttendances", void 0);


},
"./libs/common/src/dto/employee/create-employee.dto.ts"(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  CreateEmployeeDto: () => (CreateEmployeeDto)
});
/* import */ var class_validator__rspack_import_0 = __webpack_require__("class-validator");
/* import */ var _nestjs_swagger__rspack_import_1 = __webpack_require__("@nestjs/swagger");
function _define_property(obj, key, value) {
    if (key in obj) {
        Object.defineProperty(obj, key, {
            value: value,
            enumerable: true,
            configurable: true,
            writable: true
        });
    } else obj[key] = value;
    return obj;
}
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") {
        r = Reflect.decorate(decorators, target, key, desc);
    } else {
        for(var i = decorators.length - 1; i >= 0; i--){
            if (d = decorators[i]) {
                r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
            }
        }
    }
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
function _ts_metadata(metadataKey, metadataValue) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") {
        return Reflect.metadata(metadataKey, metadataValue);
    }
}


class CreateEmployeeDto {
    constructor(){
        _define_property(this, "employeeId", void 0);
        _define_property(this, "email", void 0);
        _define_property(this, "password", void 0);
        _define_property(this, "fullName", void 0);
        _define_property(this, "department", void 0);
        _define_property(this, "position", void 0);
        _define_property(this, "phone", void 0);
    }
}
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_1.ApiProperty)({
        description: 'Employee ID (NIK)',
        example: 'EMP005',
        maxLength: 30
    }),
    (0,class_validator__rspack_import_0.IsString)(),
    (0,class_validator__rspack_import_0.IsNotEmpty)(),
    (0,class_validator__rspack_import_0.MaxLength)(30),
    (0,class_validator__rspack_import_0.Matches)(/^[a-zA-Z0-9_-]+$/),
    _ts_metadata("design:type", String)
], CreateEmployeeDto.prototype, "employeeId", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_1.ApiProperty)({
        description: 'Employee email address',
        example: 'rudi@worktrack.test',
        format: 'email',
        maxLength: 150
    }),
    (0,class_validator__rspack_import_0.IsEmail)(),
    (0,class_validator__rspack_import_0.MaxLength)(150),
    _ts_metadata("design:type", String)
], CreateEmployeeDto.prototype, "email", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_1.ApiProperty)({
        description: 'Initial employee password',
        example: 'DemoPassword123!',
        minLength: 8,
        maxLength: 72,
        format: 'password',
        writeOnly: true
    }),
    (0,class_validator__rspack_import_0.IsString)(),
    (0,class_validator__rspack_import_0.MinLength)(8),
    (0,class_validator__rspack_import_0.MaxLength)(72),
    _ts_metadata("design:type", String)
], CreateEmployeeDto.prototype, "password", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_1.ApiProperty)({
        description: 'Employee full name',
        example: 'Rudi Hartono',
        maxLength: 150
    }),
    (0,class_validator__rspack_import_0.IsString)(),
    (0,class_validator__rspack_import_0.IsNotEmpty)(),
    (0,class_validator__rspack_import_0.MaxLength)(150),
    _ts_metadata("design:type", String)
], CreateEmployeeDto.prototype, "fullName", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_1.ApiProperty)({
        description: 'Employee department',
        example: 'IT',
        maxLength: 100
    }),
    (0,class_validator__rspack_import_0.IsString)(),
    (0,class_validator__rspack_import_0.IsNotEmpty)(),
    (0,class_validator__rspack_import_0.MaxLength)(100),
    _ts_metadata("design:type", String)
], CreateEmployeeDto.prototype, "department", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_1.ApiProperty)({
        description: 'Employee job position',
        example: 'Backend Developer',
        maxLength: 100
    }),
    (0,class_validator__rspack_import_0.IsString)(),
    (0,class_validator__rspack_import_0.IsNotEmpty)(),
    (0,class_validator__rspack_import_0.MaxLength)(100),
    _ts_metadata("design:type", String)
], CreateEmployeeDto.prototype, "position", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_1.ApiPropertyOptional)({
        description: 'Employee phone number',
        example: '081234567890',
        maxLength: 20,
        nullable: true,
        type: String
    }),
    (0,class_validator__rspack_import_0.IsOptional)(),
    (0,class_validator__rspack_import_0.IsString)(),
    (0,class_validator__rspack_import_0.MaxLength)(20),
    _ts_metadata("design:type", Object)
], CreateEmployeeDto.prototype, "phone", void 0);


},
"./libs/common/src/dto/employee/employee-action-response.dto.ts"(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  CreateEmployeeResponseDto: () => (CreateEmployeeResponseDto),
  DeactivateEmployeeResponseDto: () => (DeactivateEmployeeResponseDto),
  EmployeeDetailResponseDto: () => (EmployeeDetailResponseDto),
  UpdateEmployeeResponseDto: () => (UpdateEmployeeResponseDto)
});
/* import */ var _nestjs_swagger__rspack_import_0 = __webpack_require__("@nestjs/swagger");
/* import */ var _employee_response_dto_js__rspack_import_1 = __webpack_require__("./libs/common/src/dto/employee/employee-response.dto.ts");
function _define_property(obj, key, value) {
    if (key in obj) {
        Object.defineProperty(obj, key, {
            value: value,
            enumerable: true,
            configurable: true,
            writable: true
        });
    } else obj[key] = value;
    return obj;
}
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") {
        r = Reflect.decorate(decorators, target, key, desc);
    } else {
        for(var i = decorators.length - 1; i >= 0; i--){
            if (d = decorators[i]) {
                r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
            }
        }
    }
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
function _ts_metadata(metadataKey, metadataValue) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") {
        return Reflect.metadata(metadataKey, metadataValue);
    }
}


class EmployeeDetailResponseDto {
    constructor(){
        _define_property(this, "data", void 0);
    }
}
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        type: ()=>_employee_response_dto_js__rspack_import_1.EmployeeResponseDto
    }),
    _ts_metadata("design:type", typeof _employee_response_dto_js__rspack_import_1.EmployeeResponseDto === "undefined" ? Object : _employee_response_dto_js__rspack_import_1.EmployeeResponseDto)
], EmployeeDetailResponseDto.prototype, "data", void 0);
class CreateEmployeeResponseDto extends EmployeeDetailResponseDto {
    constructor(...args){
        super(...args), _define_property(this, "message", void 0);
    }
}
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        example: 'Employee created successfully'
    }),
    _ts_metadata("design:type", String)
], CreateEmployeeResponseDto.prototype, "message", void 0);
class UpdateEmployeeResponseDto extends EmployeeDetailResponseDto {
    constructor(...args){
        super(...args), _define_property(this, "message", void 0);
    }
}
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        example: 'Employee updated successfully'
    }),
    _ts_metadata("design:type", String)
], UpdateEmployeeResponseDto.prototype, "message", void 0);
class DeactivateEmployeeResponseDto extends EmployeeDetailResponseDto {
    constructor(...args){
        super(...args), _define_property(this, "message", void 0);
    }
}
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        example: 'Employee deactivated successfully'
    }),
    _ts_metadata("design:type", String)
], DeactivateEmployeeResponseDto.prototype, "message", void 0);


},
"./libs/common/src/dto/employee/employee-list-response.dto.ts"(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  EmployeeListResponseDto: () => (EmployeeListResponseDto),
  PaginationMetaDto: () => (PaginationMetaDto)
});
/* import */ var _nestjs_swagger__rspack_import_0 = __webpack_require__("@nestjs/swagger");
/* import */ var _employee_response_dto_js__rspack_import_1 = __webpack_require__("./libs/common/src/dto/employee/employee-response.dto.ts");
function _define_property(obj, key, value) {
    if (key in obj) {
        Object.defineProperty(obj, key, {
            value: value,
            enumerable: true,
            configurable: true,
            writable: true
        });
    } else obj[key] = value;
    return obj;
}
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") {
        r = Reflect.decorate(decorators, target, key, desc);
    } else {
        for(var i = decorators.length - 1; i >= 0; i--){
            if (d = decorators[i]) {
                r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
            }
        }
    }
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
function _ts_metadata(metadataKey, metadataValue) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") {
        return Reflect.metadata(metadataKey, metadataValue);
    }
}


class PaginationMetaDto {
    constructor(){
        _define_property(this, "page", void 0);
        _define_property(this, "limit", void 0);
        _define_property(this, "total", void 0);
        _define_property(this, "totalPages", void 0);
    }
}
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        example: 1
    }),
    _ts_metadata("design:type", Number)
], PaginationMetaDto.prototype, "page", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        example: 10
    }),
    _ts_metadata("design:type", Number)
], PaginationMetaDto.prototype, "limit", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        example: 4
    }),
    _ts_metadata("design:type", Number)
], PaginationMetaDto.prototype, "total", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        example: 1
    }),
    _ts_metadata("design:type", Number)
], PaginationMetaDto.prototype, "totalPages", void 0);
class EmployeeListResponseDto {
    constructor(){
        _define_property(this, "data", void 0);
        _define_property(this, "meta", void 0);
    }
}
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        type: [
            _employee_response_dto_js__rspack_import_1.EmployeeResponseDto
        ]
    }),
    _ts_metadata("design:type", Array)
], EmployeeListResponseDto.prototype, "data", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        type: ()=>PaginationMetaDto
    }),
    _ts_metadata("design:type", typeof PaginationMetaDto === "undefined" ? Object : PaginationMetaDto)
], EmployeeListResponseDto.prototype, "meta", void 0);


},
"./libs/common/src/dto/employee/employee-response.dto.ts"(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  EmployeeResponseDto: () => (EmployeeResponseDto)
});
/* import */ var _nestjs_swagger__rspack_import_0 = __webpack_require__("@nestjs/swagger");
/* import */ var _enum_user_role_enum_js__rspack_import_1 = __webpack_require__("./libs/common/src/enum/user-role-enum.ts");
function _define_property(obj, key, value) {
    if (key in obj) {
        Object.defineProperty(obj, key, {
            value: value,
            enumerable: true,
            configurable: true,
            writable: true
        });
    } else obj[key] = value;
    return obj;
}
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") {
        r = Reflect.decorate(decorators, target, key, desc);
    } else {
        for(var i = decorators.length - 1; i >= 0; i--){
            if (d = decorators[i]) {
                r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
            }
        }
    }
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
function _ts_metadata(metadataKey, metadataValue) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") {
        return Reflect.metadata(metadataKey, metadataValue);
    }
}


class EmployeeResponseDto {
    constructor(){
        _define_property(this, "id", void 0);
        _define_property(this, "userId", void 0);
        _define_property(this, "employeeId", void 0);
        _define_property(this, "email", void 0);
        _define_property(this, "fullName", void 0);
        _define_property(this, "department", void 0);
        _define_property(this, "position", void 0);
        _define_property(this, "phone", void 0);
        _define_property(this, "role", void 0);
        _define_property(this, "isActive", void 0);
        _define_property(this, "createdAt", void 0);
        _define_property(this, "updatedAt", void 0);
    }
}
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        description: 'Employee primary key',
        example: 1
    }),
    _ts_metadata("design:type", Number)
], EmployeeResponseDto.prototype, "id", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        description: 'User primary key',
        example: 2
    }),
    _ts_metadata("design:type", Number)
], EmployeeResponseDto.prototype, "userId", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        description: 'Employee ID (NIK)',
        example: 'EMP001'
    }),
    _ts_metadata("design:type", String)
], EmployeeResponseDto.prototype, "employeeId", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        example: 'budi@worktrack.test'
    }),
    _ts_metadata("design:type", String)
], EmployeeResponseDto.prototype, "email", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        example: 'Budi Santoso'
    }),
    _ts_metadata("design:type", String)
], EmployeeResponseDto.prototype, "fullName", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        example: 'IT'
    }),
    _ts_metadata("design:type", String)
], EmployeeResponseDto.prototype, "department", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        example: 'Software Engineer'
    }),
    _ts_metadata("design:type", String)
], EmployeeResponseDto.prototype, "position", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        type: String,
        nullable: true,
        example: '081234567890'
    }),
    _ts_metadata("design:type", Object)
], EmployeeResponseDto.prototype, "phone", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        enum: _enum_user_role_enum_js__rspack_import_1.UserRole,
        example: _enum_user_role_enum_js__rspack_import_1.UserRole.EMPLOYEE
    }),
    _ts_metadata("design:type", typeof _enum_user_role_enum_js__rspack_import_1.UserRole === "undefined" ? Object : _enum_user_role_enum_js__rspack_import_1.UserRole)
], EmployeeResponseDto.prototype, "role", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        example: true
    }),
    _ts_metadata("design:type", Boolean)
], EmployeeResponseDto.prototype, "isActive", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        type: String,
        format: 'date-time',
        example: '2026-12-05T01:00:00.000Z'
    }),
    _ts_metadata("design:type", typeof Date === "undefined" ? Object : Date)
], EmployeeResponseDto.prototype, "createdAt", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_0.ApiProperty)({
        type: String,
        format: 'date-time',
        example: '2026-12-05T01:00:00.000Z'
    }),
    _ts_metadata("design:type", typeof Date === "undefined" ? Object : Date)
], EmployeeResponseDto.prototype, "updatedAt", void 0);


},
"./libs/common/src/dto/employee/query-employee.dto.ts"(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  QueryEmployeeDto: () => (QueryEmployeeDto)
});
/* import */ var class_validator__rspack_import_0 = __webpack_require__("class-validator");
/* import */ var class_transformer__rspack_import_1 = __webpack_require__("class-transformer");
/* import */ var _nestjs_swagger__rspack_import_2 = __webpack_require__("@nestjs/swagger");
function _define_property(obj, key, value) {
    if (key in obj) {
        Object.defineProperty(obj, key, {
            value: value,
            enumerable: true,
            configurable: true,
            writable: true
        });
    } else obj[key] = value;
    return obj;
}
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") {
        r = Reflect.decorate(decorators, target, key, desc);
    } else {
        for(var i = decorators.length - 1; i >= 0; i--){
            if (d = decorators[i]) {
                r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
            }
        }
    }
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
function _ts_metadata(metadataKey, metadataValue) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") {
        return Reflect.metadata(metadataKey, metadataValue);
    }
}



class QueryEmployeeDto {
    constructor(){
        _define_property(this, "page", 1);
        _define_property(this, "limit", 10);
        _define_property(this, "search", void 0);
        _define_property(this, "department", void 0);
        _define_property(this, "isActive", void 0);
    }
}
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_2.ApiPropertyOptional)({
        description: 'Page number',
        example: 1,
        default: 1,
        minimum: 1
    }),
    (0,class_validator__rspack_import_0.IsOptional)(),
    (0,class_transformer__rspack_import_1.Type)(()=>Number),
    (0,class_validator__rspack_import_0.IsInt)(),
    (0,class_validator__rspack_import_0.Min)(1),
    _ts_metadata("design:type", Number)
], QueryEmployeeDto.prototype, "page", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_2.ApiPropertyOptional)({
        description: 'Number of employees per page',
        example: 10,
        default: 10,
        minimum: 1,
        maximum: 100
    }),
    (0,class_validator__rspack_import_0.IsOptional)(),
    (0,class_transformer__rspack_import_1.Type)(()=>Number),
    (0,class_validator__rspack_import_0.IsInt)(),
    (0,class_validator__rspack_import_0.Min)(1),
    (0,class_validator__rspack_import_0.Max)(100),
    _ts_metadata("design:type", Number)
], QueryEmployeeDto.prototype, "limit", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_2.ApiPropertyOptional)({
        description: 'Search by name, employee ID, or email',
        example: 'Budi',
        maxLength: 150
    }),
    (0,class_validator__rspack_import_0.IsOptional)(),
    (0,class_validator__rspack_import_0.IsString)(),
    (0,class_validator__rspack_import_0.MaxLength)(150),
    _ts_metadata("design:type", String)
], QueryEmployeeDto.prototype, "search", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_2.ApiPropertyOptional)({
        description: 'Filter by department',
        example: 'IT',
        maxLength: 100
    }),
    (0,class_validator__rspack_import_0.IsOptional)(),
    (0,class_validator__rspack_import_0.IsString)(),
    (0,class_validator__rspack_import_0.MaxLength)(100),
    _ts_metadata("design:type", String)
], QueryEmployeeDto.prototype, "department", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_2.ApiPropertyOptional)({
        description: 'Filter by account status',
        example: true,
        type: Boolean
    }),
    (0,class_validator__rspack_import_0.IsOptional)(),
    (0,class_transformer__rspack_import_1.Transform)(({ value })=>{
        if (value === 'true') return true;
        if (value === 'false') return false;
        return value;
    }),
    (0,class_validator__rspack_import_0.IsBoolean)(),
    _ts_metadata("design:type", Boolean)
], QueryEmployeeDto.prototype, "isActive", void 0);


},
"./libs/common/src/dto/employee/update-employee.dto.ts"(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  UpdateEmployeeDto: () => (UpdateEmployeeDto)
});
/* import */ var class_validator__rspack_import_0 = __webpack_require__("class-validator");
/* import */ var _nestjs_swagger__rspack_import_1 = __webpack_require__("@nestjs/swagger");
function _define_property(obj, key, value) {
    if (key in obj) {
        Object.defineProperty(obj, key, {
            value: value,
            enumerable: true,
            configurable: true,
            writable: true
        });
    } else obj[key] = value;
    return obj;
}
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") {
        r = Reflect.decorate(decorators, target, key, desc);
    } else {
        for(var i = decorators.length - 1; i >= 0; i--){
            if (d = decorators[i]) {
                r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
            }
        }
    }
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
function _ts_metadata(metadataKey, metadataValue) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") {
        return Reflect.metadata(metadataKey, metadataValue);
    }
}


class UpdateEmployeeDto {
    constructor(){
        _define_property(this, "email", void 0);
        _define_property(this, "password", void 0);
        _define_property(this, "fullName", void 0);
        _define_property(this, "department", void 0);
        _define_property(this, "position", void 0);
        _define_property(this, "phone", void 0);
        _define_property(this, "isActive", void 0);
    }
}
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_1.ApiPropertyOptional)({
        example: 'rudi.updated@worktrack.test',
        format: 'email',
        maxLength: 150
    }),
    (0,class_validator__rspack_import_0.ValidateIf)((_, value)=>value !== undefined),
    (0,class_validator__rspack_import_0.IsEmail)(),
    (0,class_validator__rspack_import_0.MaxLength)(150),
    _ts_metadata("design:type", String)
], UpdateEmployeeDto.prototype, "email", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_1.ApiPropertyOptional)({
        description: 'New employee password',
        example: 'NewDemoPassword123!',
        minLength: 8,
        maxLength: 72,
        format: 'password',
        writeOnly: true
    }),
    (0,class_validator__rspack_import_0.ValidateIf)((_, value)=>value !== undefined),
    (0,class_validator__rspack_import_0.IsString)(),
    (0,class_validator__rspack_import_0.MinLength)(8),
    (0,class_validator__rspack_import_0.MaxLength)(72),
    _ts_metadata("design:type", String)
], UpdateEmployeeDto.prototype, "password", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_1.ApiPropertyOptional)({
        example: 'Rudi Hartono',
        maxLength: 150
    }),
    (0,class_validator__rspack_import_0.ValidateIf)((_, value)=>value !== undefined),
    (0,class_validator__rspack_import_0.IsString)(),
    (0,class_validator__rspack_import_0.IsNotEmpty)(),
    (0,class_validator__rspack_import_0.MaxLength)(150),
    _ts_metadata("design:type", String)
], UpdateEmployeeDto.prototype, "fullName", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_1.ApiPropertyOptional)({
        example: 'IT',
        maxLength: 100
    }),
    (0,class_validator__rspack_import_0.ValidateIf)((_, value)=>value !== undefined),
    (0,class_validator__rspack_import_0.IsString)(),
    (0,class_validator__rspack_import_0.IsNotEmpty)(),
    (0,class_validator__rspack_import_0.MaxLength)(100),
    _ts_metadata("design:type", String)
], UpdateEmployeeDto.prototype, "department", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_1.ApiPropertyOptional)({
        example: 'Senior Backend Developer',
        maxLength: 100
    }),
    (0,class_validator__rspack_import_0.ValidateIf)((_, value)=>value !== undefined),
    (0,class_validator__rspack_import_0.IsString)(),
    (0,class_validator__rspack_import_0.IsNotEmpty)(),
    (0,class_validator__rspack_import_0.MaxLength)(100),
    _ts_metadata("design:type", String)
], UpdateEmployeeDto.prototype, "position", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_1.ApiPropertyOptional)({
        example: '081234567890',
        nullable: true,
        type: String,
        maxLength: 20
    }),
    (0,class_validator__rspack_import_0.IsOptional)(),
    (0,class_validator__rspack_import_0.IsString)(),
    (0,class_validator__rspack_import_0.MaxLength)(20),
    _ts_metadata("design:type", Object)
], UpdateEmployeeDto.prototype, "phone", void 0);
_ts_decorate([
    (0,_nestjs_swagger__rspack_import_1.ApiPropertyOptional)({
        description: 'Employee account status',
        example: true
    }),
    (0,class_validator__rspack_import_0.ValidateIf)((_, value)=>value !== undefined),
    (0,class_validator__rspack_import_0.IsBoolean)(),
    _ts_metadata("design:type", Boolean)
], UpdateEmployeeDto.prototype, "isActive", void 0);


},
"./libs/common/src/enum/user-role-enum.ts"(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  UserRole: () => (UserRole)
});
var UserRole = /*#__PURE__*/ function(UserRole) {
    UserRole["HRD"] = "HRD";
    UserRole["EMPLOYEE"] = "EMPLOYEE";
    return UserRole;
}({});


},
"./libs/common/src/index.ts"(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  AttendanceDetailResponseDto: () => (/* reexport safe */ _dto_attendance_attendance_action_response_dto_js__rspack_import_20.AttendanceDetailResponseDto),
  AttendanceEmployeeDto: () => (/* reexport safe */ _dto_attendance_attendance_with_employee_response_dto_js__rspack_import_19.AttendanceEmployeeDto),
  AttendanceListResponseDto: () => (/* reexport safe */ _dto_attendance_attendance_list_response_dto_js__rspack_import_21.AttendanceListResponseDto),
  AttendanceResponseDto: () => (/* reexport safe */ _dto_attendance_attendance_response_dto_js__rspack_import_18.AttendanceResponseDto),
  AttendanceTrendDto: () => (/* reexport safe */ _dto_dashboard_hrd_dashboard_response_dto_js__rspack_import_24.AttendanceTrendDto),
  AttendanceWithEmployeeResponseDto: () => (/* reexport safe */ _dto_attendance_attendance_with_employee_response_dto_js__rspack_import_19.AttendanceWithEmployeeResponseDto),
  CommonModule: () => (/* reexport safe */ _common_module_js__rspack_import_0.CommonModule),
  CommonService: () => (/* reexport safe */ _common_service_js__rspack_import_1.CommonService),
  CreateAttendanceDto: () => (/* reexport safe */ _dto_attendance_create_attendance_dto_js__rspack_import_8.CreateAttendanceDto),
  CreateAttendanceResponseDto: () => (/* reexport safe */ _dto_attendance_attendance_action_response_dto_js__rspack_import_20.CreateAttendanceResponseDto),
  CreateEmployeeDto: () => (/* reexport safe */ _dto_employee_create_employee_dto_js__rspack_import_5.CreateEmployeeDto),
  CreateEmployeeResponseDto: () => (/* reexport safe */ _dto_employee_employee_action_response_dto_js__rspack_import_17.CreateEmployeeResponseDto),
  DashboardAttendanceDto: () => (/* reexport safe */ _dto_dashboard_dashboard_attendance_dto_js__rspack_import_22.DashboardAttendanceDto),
  DashboardEmployeeDto: () => (/* reexport safe */ _dto_dashboard_employee_dashboard_response_dto_js__rspack_import_23.DashboardEmployeeDto),
  DeactivateEmployeeResponseDto: () => (/* reexport safe */ _dto_employee_employee_action_response_dto_js__rspack_import_17.DeactivateEmployeeResponseDto),
  DepartmentSummaryDto: () => (/* reexport safe */ _dto_dashboard_hrd_dashboard_response_dto_js__rspack_import_24.DepartmentSummaryDto),
  EmployeeDashboardResponseDto: () => (/* reexport safe */ _dto_dashboard_employee_dashboard_response_dto_js__rspack_import_23.EmployeeDashboardResponseDto),
  EmployeeDashboardSummaryDto: () => (/* reexport safe */ _dto_dashboard_employee_dashboard_response_dto_js__rspack_import_23.EmployeeDashboardSummaryDto),
  EmployeeDetailResponseDto: () => (/* reexport safe */ _dto_employee_employee_action_response_dto_js__rspack_import_17.EmployeeDetailResponseDto),
  EmployeeListResponseDto: () => (/* reexport safe */ _dto_employee_employee_list_response_dto_js__rspack_import_16.EmployeeListResponseDto),
  EmployeeProfileDto: () => (/* reexport safe */ _dto_auth_profile_response_dto_js__rspack_import_14.EmployeeProfileDto),
  EmployeeResponseDto: () => (/* reexport safe */ _dto_employee_employee_response_dto_js__rspack_import_15.EmployeeResponseDto),
  HrdDashboardResponseDto: () => (/* reexport safe */ _dto_dashboard_hrd_dashboard_response_dto_js__rspack_import_24.HrdDashboardResponseDto),
  HrdDashboardSummaryDto: () => (/* reexport safe */ _dto_dashboard_hrd_dashboard_response_dto_js__rspack_import_24.HrdDashboardSummaryDto),
  HrdRecentAttendanceDto: () => (/* reexport safe */ _dto_dashboard_hrd_dashboard_response_dto_js__rspack_import_24.HrdRecentAttendanceDto),
  LoginDto: () => (/* reexport safe */ _dto_auth_login_dto_js__rspack_import_3.LoginDto),
  LoginResponseDto: () => (/* reexport safe */ _dto_auth_login_response_dto_js__rspack_import_13.LoginResponseDto),
  LoginUserDto: () => (/* reexport safe */ _dto_auth_login_response_dto_js__rspack_import_13.LoginUserDto),
  MyAttendanceListResponseDto: () => (/* reexport safe */ _dto_attendance_attendance_list_response_dto_js__rspack_import_21.MyAttendanceListResponseDto),
  PaginationMetaDto: () => (/* reexport safe */ _dto_employee_employee_list_response_dto_js__rspack_import_16.PaginationMetaDto),
  ProfileResponseDto: () => (/* reexport safe */ _dto_auth_profile_response_dto_js__rspack_import_14.ProfileResponseDto),
  QueryAttendanceDto: () => (/* reexport safe */ _dto_attendance_query_attendance_dto_js__rspack_import_9.QueryAttendanceDto),
  QueryEmployeeDto: () => (/* reexport safe */ _dto_employee_query_employee_dto_js__rspack_import_7.QueryEmployeeDto),
  QueryMyAttendanceDto: () => (/* reexport safe */ _dto_attendance_query_my_attendance_dto_js__rspack_import_11.QueryMyAttendanceDto),
  TodayAttendanceResponseDto: () => (/* reexport safe */ _dto_attendance_attendance_action_response_dto_js__rspack_import_20.TodayAttendanceResponseDto),
  UpdateEmployeeDto: () => (/* reexport safe */ _dto_employee_update_employee_dto_js__rspack_import_6.UpdateEmployeeDto),
  UpdateEmployeeResponseDto: () => (/* reexport safe */ _dto_employee_employee_action_response_dto_js__rspack_import_17.UpdateEmployeeResponseDto),
  UserRole: () => (/* reexport safe */ _enum_user_role_enum_js__rspack_import_2.UserRole)
});
/* import */ var _common_module_js__rspack_import_0 = __webpack_require__("./libs/common/src/common.module.ts");
/* import */ var _common_service_js__rspack_import_1 = __webpack_require__("./libs/common/src/common.service.ts");
/* import */ var _enum_user_role_enum_js__rspack_import_2 = __webpack_require__("./libs/common/src/enum/user-role-enum.ts");
/* import */ var _dto_auth_login_dto_js__rspack_import_3 = __webpack_require__("./libs/common/src/dto/auth/login.dto.ts");
/* import */ var _interfaces_jwt_payload_interface_js__rspack_import_4 = __webpack_require__("./libs/common/src/interfaces/jwt-payload.interface.ts");
/* import */ var _dto_employee_create_employee_dto_js__rspack_import_5 = __webpack_require__("./libs/common/src/dto/employee/create-employee.dto.ts");
/* import */ var _dto_employee_update_employee_dto_js__rspack_import_6 = __webpack_require__("./libs/common/src/dto/employee/update-employee.dto.ts");
/* import */ var _dto_employee_query_employee_dto_js__rspack_import_7 = __webpack_require__("./libs/common/src/dto/employee/query-employee.dto.ts");
/* import */ var _dto_attendance_create_attendance_dto_js__rspack_import_8 = __webpack_require__("./libs/common/src/dto/attendance/create-attendance.dto.ts");
/* import */ var _dto_attendance_query_attendance_dto_js__rspack_import_9 = __webpack_require__("./libs/common/src/dto/attendance/query-attendance.dto.ts");
/* import */ var _interfaces_create_attendance_payload_interface_js__rspack_import_10 = __webpack_require__("./libs/common/src/interfaces/create-attendance-payload.interface.ts");
/* import */ var _dto_attendance_query_my_attendance_dto_js__rspack_import_11 = __webpack_require__("./libs/common/src/dto/attendance/query-my-attendance.dto.ts");
/* import */ var _interfaces_get_attendance_photo_payload_interface_js__rspack_import_12 = __webpack_require__("./libs/common/src/interfaces/get-attendance-photo-payload.interface.ts");
/* import */ var _dto_auth_login_response_dto_js__rspack_import_13 = __webpack_require__("./libs/common/src/dto/auth/login-response.dto.ts");
/* import */ var _dto_auth_profile_response_dto_js__rspack_import_14 = __webpack_require__("./libs/common/src/dto/auth/profile-response.dto.ts");
/* import */ var _dto_employee_employee_response_dto_js__rspack_import_15 = __webpack_require__("./libs/common/src/dto/employee/employee-response.dto.ts");
/* import */ var _dto_employee_employee_list_response_dto_js__rspack_import_16 = __webpack_require__("./libs/common/src/dto/employee/employee-list-response.dto.ts");
/* import */ var _dto_employee_employee_action_response_dto_js__rspack_import_17 = __webpack_require__("./libs/common/src/dto/employee/employee-action-response.dto.ts");
/* import */ var _dto_attendance_attendance_response_dto_js__rspack_import_18 = __webpack_require__("./libs/common/src/dto/attendance/attendance-response.dto.ts");
/* import */ var _dto_attendance_attendance_with_employee_response_dto_js__rspack_import_19 = __webpack_require__("./libs/common/src/dto/attendance/attendance-with-employee-response.dto.ts");
/* import */ var _dto_attendance_attendance_action_response_dto_js__rspack_import_20 = __webpack_require__("./libs/common/src/dto/attendance/attendance-action-response.dto.ts");
/* import */ var _dto_attendance_attendance_list_response_dto_js__rspack_import_21 = __webpack_require__("./libs/common/src/dto/attendance/attendance-list-response.dto.ts");
/* import */ var _dto_dashboard_dashboard_attendance_dto_js__rspack_import_22 = __webpack_require__("./libs/common/src/dto/dashboard/dashboard-attendance.dto.ts");
/* import */ var _dto_dashboard_employee_dashboard_response_dto_js__rspack_import_23 = __webpack_require__("./libs/common/src/dto/dashboard/employee-dashboard-response.dto.ts");
/* import */ var _dto_dashboard_hrd_dashboard_response_dto_js__rspack_import_24 = __webpack_require__("./libs/common/src/dto/dashboard/hrd-dashboard-response.dto.ts");



























},
"./libs/common/src/interfaces/create-attendance-payload.interface.ts"(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);



},
"./libs/common/src/interfaces/get-attendance-photo-payload.interface.ts"(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);



},
"./libs/common/src/interfaces/jwt-payload.interface.ts"(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);



},
"./libs/database/src/database.module.ts"(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  DatabaseModule: () => (DatabaseModule)
});
/* import */ var _nestjs_common__rspack_import_0 = __webpack_require__("@nestjs/common");
/* import */ var _nestjs_config__rspack_import_1 = __webpack_require__("@nestjs/config");
/* import */ var _nestjs_typeorm__rspack_import_2 = __webpack_require__("@nestjs/typeorm");
/* import */ var _entities_user_entities_js__rspack_import_3 = __webpack_require__("./libs/database/src/entities/user.entities.ts");
/* import */ var _entities_employee_entitites_js__rspack_import_4 = __webpack_require__("./libs/database/src/entities/employee.entitites.ts");
/* import */ var _entities_attandance_entities_js__rspack_import_5 = __webpack_require__("./libs/database/src/entities/attandance.entities.ts");
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") {
        r = Reflect.decorate(decorators, target, key, desc);
    } else {
        for(var i = decorators.length - 1; i >= 0; i--){
            if (d = decorators[i]) {
                r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
            }
        }
    }
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}






class DatabaseModule {
}
DatabaseModule = _ts_decorate([
    (0,_nestjs_common__rspack_import_0.Module)({
        imports: [
            _nestjs_typeorm__rspack_import_2.TypeOrmModule.forRootAsync({
                imports: [
                    _nestjs_config__rspack_import_1.ConfigModule
                ],
                inject: [
                    _nestjs_config__rspack_import_1.ConfigService
                ],
                useFactory: (config)=>({
                        type: 'mysql',
                        host: config.getOrThrow('DB_HOST'),
                        port: Number(config.get('DB_PORT', 3306)),
                        username: config.getOrThrow('DB_USERNAME'),
                        password: config.get('DB_PASSWORD', ''),
                        database: config.getOrThrow('DB_DATABASE'),
                        entities: [
                            _entities_user_entities_js__rspack_import_3.UserEntity,
                            _entities_employee_entitites_js__rspack_import_4.EmployeeEntity,
                            _entities_attandance_entities_js__rspack_import_5.AttendanceEntity
                        ],
                        autoLoadEntities: true,
                        synchronize: false,
                        logging: config.get('NODE_ENV') === 'development',
                        charset: 'utf8mb4',
                        timezone: '+07:00',
                        retryAttempts: 3,
                        retryDelay: 3000
                    })
            })
        ],
        exports: [
            _nestjs_typeorm__rspack_import_2.TypeOrmModule
        ]
    })
], DatabaseModule);


},
"./libs/database/src/entities/attandance.entities.ts"(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  AttendanceEntity: () => (AttendanceEntity)
});
/* import */ var typeorm__rspack_import_0 = __webpack_require__("typeorm");
/* import */ var _employee_entitites_js__rspack_import_1 = __webpack_require__("./libs/database/src/entities/employee.entitites.ts");
function _define_property(obj, key, value) {
    if (key in obj) {
        Object.defineProperty(obj, key, {
            value: value,
            enumerable: true,
            configurable: true,
            writable: true
        });
    } else obj[key] = value;
    return obj;
}
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") {
        r = Reflect.decorate(decorators, target, key, desc);
    } else {
        for(var i = decorators.length - 1; i >= 0; i--){
            if (d = decorators[i]) {
                r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
            }
        }
    }
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
function _ts_metadata(metadataKey, metadataValue) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") {
        return Reflect.metadata(metadataKey, metadataValue);
    }
}


class AttendanceEntity {
    constructor(){
        _define_property(this, "id", void 0);
        _define_property(this, "employeeId", void 0);
        _define_property(this, "attendanceDate", void 0);
        _define_property(this, "checkIn", void 0);
        _define_property(this, "photoPath", void 0);
        _define_property(this, "latitude", void 0);
        _define_property(this, "longitude", void 0);
        _define_property(this, "locationAccuracy", void 0);
        _define_property(this, "employee", void 0);
        _define_property(this, "createdAt", void 0);
        _define_property(this, "updatedAt", void 0);
    }
}
_ts_decorate([
    (0,typeorm__rspack_import_0.PrimaryGeneratedColumn)(),
    _ts_metadata("design:type", Number)
], AttendanceEntity.prototype, "id", void 0);
_ts_decorate([
    (0,typeorm__rspack_import_0.Column)({
        name: 'employee_id',
        type: 'int'
    }),
    _ts_metadata("design:type", Number)
], AttendanceEntity.prototype, "employeeId", void 0);
_ts_decorate([
    (0,typeorm__rspack_import_0.Column)({
        name: 'attendance_date',
        type: 'date'
    }),
    _ts_metadata("design:type", String)
], AttendanceEntity.prototype, "attendanceDate", void 0);
_ts_decorate([
    (0,typeorm__rspack_import_0.Column)({
        name: 'check_in',
        type: 'datetime'
    }),
    _ts_metadata("design:type", typeof Date === "undefined" ? Object : Date)
], AttendanceEntity.prototype, "checkIn", void 0);
_ts_decorate([
    (0,typeorm__rspack_import_0.Column)({
        name: 'photo_path',
        type: 'varchar',
        length: 255
    }),
    _ts_metadata("design:type", String)
], AttendanceEntity.prototype, "photoPath", void 0);
_ts_decorate([
    (0,typeorm__rspack_import_0.Column)({
        type: 'decimal',
        precision: 10,
        scale: 8
    }),
    _ts_metadata("design:type", String)
], AttendanceEntity.prototype, "latitude", void 0);
_ts_decorate([
    (0,typeorm__rspack_import_0.Column)({
        type: 'decimal',
        precision: 11,
        scale: 8
    }),
    _ts_metadata("design:type", String)
], AttendanceEntity.prototype, "longitude", void 0);
_ts_decorate([
    (0,typeorm__rspack_import_0.Column)({
        name: 'location_accuracy',
        type: 'float'
    }),
    _ts_metadata("design:type", Number)
], AttendanceEntity.prototype, "locationAccuracy", void 0);
_ts_decorate([
    (0,typeorm__rspack_import_0.ManyToOne)(()=>_employee_entitites_js__rspack_import_1.EmployeeEntity, (employee)=>employee.attendances, {
        nullable: false,
        onDelete: 'RESTRICT'
    }),
    (0,typeorm__rspack_import_0.JoinColumn)({
        name: 'employee_id',
        referencedColumnName: 'id'
    }),
    _ts_metadata("design:type", typeof Relation === "undefined" ? Object : Relation)
], AttendanceEntity.prototype, "employee", void 0);
_ts_decorate([
    (0,typeorm__rspack_import_0.CreateDateColumn)({
        name: 'created_at',
        type: 'datetime'
    }),
    _ts_metadata("design:type", typeof Date === "undefined" ? Object : Date)
], AttendanceEntity.prototype, "createdAt", void 0);
_ts_decorate([
    (0,typeorm__rspack_import_0.UpdateDateColumn)({
        name: 'updated_at',
        type: 'datetime'
    }),
    _ts_metadata("design:type", typeof Date === "undefined" ? Object : Date)
], AttendanceEntity.prototype, "updatedAt", void 0);
AttendanceEntity = _ts_decorate([
    (0,typeorm__rspack_import_0.Entity)('attendances'),
    (0,typeorm__rspack_import_0.Unique)('UQ_attendance_employee_date', [
        'employeeId',
        'attendanceDate'
    ]),
    (0,typeorm__rspack_import_0.Index)('IDX_attendance_date', [
        'attendanceDate'
    ])
], AttendanceEntity);


},
"./libs/database/src/entities/employee.entitites.ts"(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  EmployeeEntity: () => (EmployeeEntity)
});
/* import */ var typeorm__rspack_import_0 = __webpack_require__("typeorm");
/* import */ var _user_entities_js__rspack_import_1 = __webpack_require__("./libs/database/src/entities/user.entities.ts");
/* import */ var _attandance_entities_js__rspack_import_2 = __webpack_require__("./libs/database/src/entities/attandance.entities.ts");
function _define_property(obj, key, value) {
    if (key in obj) {
        Object.defineProperty(obj, key, {
            value: value,
            enumerable: true,
            configurable: true,
            writable: true
        });
    } else obj[key] = value;
    return obj;
}
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") {
        r = Reflect.decorate(decorators, target, key, desc);
    } else {
        for(var i = decorators.length - 1; i >= 0; i--){
            if (d = decorators[i]) {
                r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
            }
        }
    }
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
function _ts_metadata(metadataKey, metadataValue) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") {
        return Reflect.metadata(metadataKey, metadataValue);
    }
}



class EmployeeEntity {
    constructor(){
        _define_property(this, "id", void 0);
        _define_property(this, "userId", void 0);
        _define_property(this, "fullName", void 0);
        _define_property(this, "department", void 0);
        _define_property(this, "position", void 0);
        _define_property(this, "phone", void 0);
        _define_property(this, "user", void 0);
        _define_property(this, "attendances", void 0);
        _define_property(this, "createdAt", void 0);
        _define_property(this, "updatedAt", void 0);
    }
}
_ts_decorate([
    (0,typeorm__rspack_import_0.PrimaryGeneratedColumn)(),
    _ts_metadata("design:type", Number)
], EmployeeEntity.prototype, "id", void 0);
_ts_decorate([
    (0,typeorm__rspack_import_0.Column)({
        name: 'user_id',
        type: 'int',
        unique: true
    }),
    _ts_metadata("design:type", Number)
], EmployeeEntity.prototype, "userId", void 0);
_ts_decorate([
    (0,typeorm__rspack_import_0.Column)({
        name: 'full_name',
        type: 'varchar',
        length: 150
    }),
    _ts_metadata("design:type", String)
], EmployeeEntity.prototype, "fullName", void 0);
_ts_decorate([
    (0,typeorm__rspack_import_0.Column)({
        type: 'varchar',
        length: 100
    }),
    _ts_metadata("design:type", String)
], EmployeeEntity.prototype, "department", void 0);
_ts_decorate([
    (0,typeorm__rspack_import_0.Column)({
        type: 'varchar',
        length: 100
    }),
    _ts_metadata("design:type", String)
], EmployeeEntity.prototype, "position", void 0);
_ts_decorate([
    (0,typeorm__rspack_import_0.Column)({
        type: 'varchar',
        length: 20,
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], EmployeeEntity.prototype, "phone", void 0);
_ts_decorate([
    (0,typeorm__rspack_import_0.OneToOne)(()=>_user_entities_js__rspack_import_1.UserEntity, (user)=>user.employee, {
        nullable: false,
        onDelete: 'RESTRICT'
    }),
    (0,typeorm__rspack_import_0.JoinColumn)({
        name: 'user_id',
        referencedColumnName: 'id'
    }),
    _ts_metadata("design:type", typeof Relation === "undefined" ? Object : Relation)
], EmployeeEntity.prototype, "user", void 0);
_ts_decorate([
    (0,typeorm__rspack_import_0.OneToMany)(()=>_attandance_entities_js__rspack_import_2.AttendanceEntity, (attendance)=>attendance.employee),
    _ts_metadata("design:type", typeof Relation === "undefined" ? Object : Relation)
], EmployeeEntity.prototype, "attendances", void 0);
_ts_decorate([
    (0,typeorm__rspack_import_0.CreateDateColumn)({
        name: 'created_at',
        type: 'datetime'
    }),
    _ts_metadata("design:type", typeof Date === "undefined" ? Object : Date)
], EmployeeEntity.prototype, "createdAt", void 0);
_ts_decorate([
    (0,typeorm__rspack_import_0.UpdateDateColumn)({
        name: 'updated_at',
        type: 'datetime'
    }),
    _ts_metadata("design:type", typeof Date === "undefined" ? Object : Date)
], EmployeeEntity.prototype, "updatedAt", void 0);
EmployeeEntity = _ts_decorate([
    (0,typeorm__rspack_import_0.Entity)('employees')
], EmployeeEntity);


},
"./libs/database/src/entities/user.entities.ts"(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  UserEntity: () => (UserEntity)
});
/* import */ var typeorm__rspack_import_0 = __webpack_require__("typeorm");
/* import */ var _common_src_enum_user_role_enum_js__rspack_import_1 = __webpack_require__("./libs/common/src/enum/user-role-enum.ts");
/* import */ var _employee_entitites_js__rspack_import_2 = __webpack_require__("./libs/database/src/entities/employee.entitites.ts");
function _define_property(obj, key, value) {
    if (key in obj) {
        Object.defineProperty(obj, key, {
            value: value,
            enumerable: true,
            configurable: true,
            writable: true
        });
    } else obj[key] = value;
    return obj;
}
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") {
        r = Reflect.decorate(decorators, target, key, desc);
    } else {
        for(var i = decorators.length - 1; i >= 0; i--){
            if (d = decorators[i]) {
                r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
            }
        }
    }
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
function _ts_metadata(metadataKey, metadataValue) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") {
        return Reflect.metadata(metadataKey, metadataValue);
    }
}



class UserEntity {
    constructor(){
        _define_property(this, "id", void 0);
        _define_property(this, "employeeId", void 0);
        _define_property(this, "email", void 0);
        _define_property(this, "password", void 0);
        _define_property(this, "role", void 0);
        _define_property(this, "isActive", void 0);
        _define_property(this, "employee", void 0);
        _define_property(this, "createdAt", void 0);
        _define_property(this, "updatedAt", void 0);
    }
}
_ts_decorate([
    (0,typeorm__rspack_import_0.PrimaryGeneratedColumn)(),
    _ts_metadata("design:type", Number)
], UserEntity.prototype, "id", void 0);
_ts_decorate([
    (0,typeorm__rspack_import_0.Column)({
        name: 'employee_id',
        type: 'varchar',
        length: 30,
        unique: true
    }),
    _ts_metadata("design:type", String)
], UserEntity.prototype, "employeeId", void 0);
_ts_decorate([
    (0,typeorm__rspack_import_0.Column)({
        type: 'varchar',
        length: 150,
        unique: true
    }),
    _ts_metadata("design:type", String)
], UserEntity.prototype, "email", void 0);
_ts_decorate([
    (0,typeorm__rspack_import_0.Column)({
        type: 'varchar',
        length: 255,
        select: false
    }),
    _ts_metadata("design:type", String)
], UserEntity.prototype, "password", void 0);
_ts_decorate([
    (0,typeorm__rspack_import_0.Column)({
        type: 'enum',
        enum: _common_src_enum_user_role_enum_js__rspack_import_1.UserRole,
        default: _common_src_enum_user_role_enum_js__rspack_import_1.UserRole.EMPLOYEE
    }),
    _ts_metadata("design:type", typeof _common_src_enum_user_role_enum_js__rspack_import_1.UserRole === "undefined" ? Object : _common_src_enum_user_role_enum_js__rspack_import_1.UserRole)
], UserEntity.prototype, "role", void 0);
_ts_decorate([
    (0,typeorm__rspack_import_0.Column)({
        name: 'is_active',
        type: 'boolean',
        default: true
    }),
    _ts_metadata("design:type", Boolean)
], UserEntity.prototype, "isActive", void 0);
_ts_decorate([
    (0,typeorm__rspack_import_0.OneToOne)(()=>_employee_entitites_js__rspack_import_2.EmployeeEntity, (employee)=>employee.user),
    _ts_metadata("design:type", Object)
], UserEntity.prototype, "employee", void 0);
_ts_decorate([
    (0,typeorm__rspack_import_0.CreateDateColumn)({
        name: 'created_at',
        type: 'datetime'
    }),
    _ts_metadata("design:type", typeof Date === "undefined" ? Object : Date)
], UserEntity.prototype, "createdAt", void 0);
_ts_decorate([
    (0,typeorm__rspack_import_0.UpdateDateColumn)({
        name: 'updated_at',
        type: 'datetime'
    }),
    _ts_metadata("design:type", typeof Date === "undefined" ? Object : Date)
], UserEntity.prototype, "updatedAt", void 0);
UserEntity = _ts_decorate([
    (0,typeorm__rspack_import_0.Entity)('users')
], UserEntity);


},
"./libs/database/src/index.ts"(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  AttendanceEntity: () => (/* reexport safe */ _entities_attandance_entities_js__rspack_import_3.AttendanceEntity),
  DatabaseModule: () => (/* reexport safe */ _database_module_js__rspack_import_0.DatabaseModule),
  EmployeeEntity: () => (/* reexport safe */ _entities_employee_entitites_js__rspack_import_2.EmployeeEntity),
  UserEntity: () => (/* reexport safe */ _entities_user_entities_js__rspack_import_1.UserEntity)
});
/* import */ var _database_module_js__rspack_import_0 = __webpack_require__("./libs/database/src/database.module.ts");
/* import */ var _entities_user_entities_js__rspack_import_1 = __webpack_require__("./libs/database/src/entities/user.entities.ts");
/* import */ var _entities_employee_entitites_js__rspack_import_2 = __webpack_require__("./libs/database/src/entities/employee.entitites.ts");
/* import */ var _entities_attandance_entities_js__rspack_import_3 = __webpack_require__("./libs/database/src/entities/attandance.entities.ts");






},

});
// The module cache
var __webpack_module_cache__ = {};

// The require function
function __webpack_require__(moduleId) {

// Check if module is in cache
var cachedModule = __webpack_module_cache__[moduleId];
if (cachedModule !== undefined) {
return cachedModule.exports;
}
// Create a new module (and put it into the cache)
var module = (__webpack_module_cache__[moduleId] = {
exports: {}
});
// Execute the module function
__webpack_modules__[moduleId](module, module.exports, __webpack_require__);

// Return the exports of the module
return module.exports;

}

// webpack/runtime/define_property_getters
(() => {
__webpack_require__.d = (exports, getters, values) => {
	var define = (defs, kind) => {
		for(var key in defs) {
			if(__webpack_require__.o(defs, key) && !__webpack_require__.o(exports, key)) {
				Object.defineProperty(exports, key, { enumerable: true, [kind]: defs[key] });
			}
		}
	};
	define(getters, "get");
	define(values, "value");
};
})();
// webpack/runtime/has_own_property
(() => {
__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
})();
// webpack/runtime/make_namespace_object
(() => {
// define __esModule on exports
__webpack_require__.r = (exports) => {
	Object.defineProperties(exports, { [Symbol.toStringTag]: { value: 'Module' }, __esModule: { value: true } });
};
})();
var __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be isolated against other modules in the chunk.
(() => {
__webpack_require__.r(__webpack_exports__);
/* import */ var dotenv_config__rspack_import_0 = __webpack_require__("dotenv/config");
/* import */ var _nestjs_core__rspack_import_1 = __webpack_require__("@nestjs/core");
/* import */ var _nestjs_microservices__rspack_import_2 = __webpack_require__("@nestjs/microservices");
/* import */ var _attendance_service_module_js__rspack_import_3 = __webpack_require__("./apps/attendance-service/src/attendance-service.module.ts");




async function bootstrap() {
    const port = Number(process.env.ATTENDANCE_SERVICE_PORT || 3003);
    const app = await _nestjs_core__rspack_import_1.NestFactory.createMicroservice(_attendance_service_module_js__rspack_import_3.AttendanceServiceModule, {
        transport: _nestjs_microservices__rspack_import_2.Transport.TCP,
        options: {
            host: process.env.ATTENDANCE_SERVICE_HOST || '127.0.0.1',
            port
        }
    });
    await app.listen();
    console.log(`Attendance Service running on port ${port}`);
}
bootstrap();

})();


//# sourceMappingURL=main.js.map