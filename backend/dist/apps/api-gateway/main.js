import * as __rspack_external__nestjs_common_a04939da from "@nestjs/common";
import * as __rspack_external__nestjs_config_8f4d8a2e from "@nestjs/config";
import * as __rspack_external__nestjs_core_d7b00a1a from "@nestjs/core";
import * as __rspack_external__nestjs_microservices_a8954161 from "@nestjs/microservices";
import * as __rspack_external__nestjs_passport_18907953 from "@nestjs/passport";
import * as __rspack_external__nestjs_platform_express_cb7ac6b9 from "@nestjs/platform-express";
import * as __rspack_external__nestjs_swagger_7cd450b5 from "@nestjs/swagger";
import * as __rspack_external_class_transformer_c5a479fb from "class-transformer";
import * as __rspack_external_class_validator_7b99ef4d from "class-validator";
import * as __rspack_external_multer from "multer";
import * as __rspack_external_passport_jwt_dfbe26e1 from "passport-jwt";
import * as __rspack_external_rxjs from "rxjs";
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
"@nestjs/passport"(module) {

module.exports = __rspack_external__nestjs_passport_18907953;


},
"@nestjs/platform-express"(module) {

module.exports = __rspack_external__nestjs_platform_express_cb7ac6b9;


},
"@nestjs/swagger"(module) {

module.exports = __rspack_external__nestjs_swagger_7cd450b5;


},
"class-transformer"(module) {

module.exports = __rspack_external_class_transformer_c5a479fb;


},
"class-validator"(module) {

module.exports = __rspack_external_class_validator_7b99ef4d;


},
"multer"(module) {

module.exports = __rspack_external_multer;


},
"passport-jwt"(module) {

module.exports = __rspack_external_passport_jwt_dfbe26e1;


},
"rxjs"(module) {

module.exports = __rspack_external_rxjs;


},
"./apps/api-gateway/src/app.controller.ts"(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  AppController: () => (AppController)
});
/* import */ var _nestjs_common__rspack_import_0 = __webpack_require__("@nestjs/common");
/* import */ var _nestjs_microservices__rspack_import_1 = __webpack_require__("@nestjs/microservices");
/* import */ var rxjs__rspack_import_2 = __webpack_require__("rxjs");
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



class AppController {
    healthCheck() {
        return {
            service: 'api-gateway',
            status: 'running',
            message: 'Absensi API Gateway is healthy'
        };
    }
    authHealthCheck() {
        return this.authClient.send({
            cmd: 'auth_health'
        }, {}).pipe((0,rxjs__rspack_import_2.timeout)(5000));
    }
    employeeHealthCheck() {
        return this.employeeClient.send({
            cmd: 'employee_health'
        }, {}).pipe((0,rxjs__rspack_import_2.timeout)(5000));
    }
    attendanceHealthCheck() {
        return this.attendanceClient.send({
            cmd: 'attendance_health'
        }, {}).pipe((0,rxjs__rspack_import_2.timeout)(5000));
    }
    constructor(authClient, employeeClient, attendanceClient){
        _define_property(this, "authClient", void 0);
        _define_property(this, "employeeClient", void 0);
        _define_property(this, "attendanceClient", void 0);
        this.authClient = authClient;
        this.employeeClient = employeeClient;
        this.attendanceClient = attendanceClient;
    }
}
_ts_decorate([
    (0,_nestjs_common__rspack_import_0.Get)('health'),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", []),
    _ts_metadata("design:returntype", void 0)
], AppController.prototype, "healthCheck", null);
_ts_decorate([
    (0,_nestjs_common__rspack_import_0.Get)('health/auth'),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", []),
    _ts_metadata("design:returntype", void 0)
], AppController.prototype, "authHealthCheck", null);
_ts_decorate([
    (0,_nestjs_common__rspack_import_0.Get)('health/employee'),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", []),
    _ts_metadata("design:returntype", void 0)
], AppController.prototype, "employeeHealthCheck", null);
_ts_decorate([
    (0,_nestjs_common__rspack_import_0.Get)('health/attendance'),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", []),
    _ts_metadata("design:returntype", void 0)
], AppController.prototype, "attendanceHealthCheck", null);
AppController = _ts_decorate([
    (0,_nestjs_common__rspack_import_0.Controller)(),
    _ts_param(0, (0,_nestjs_common__rspack_import_0.Inject)('AUTH_SERVICE')),
    _ts_param(1, (0,_nestjs_common__rspack_import_0.Inject)('EMPLOYEE_SERVICE')),
    _ts_param(2, (0,_nestjs_common__rspack_import_0.Inject)('ATTENDANCE_SERVICE')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _nestjs_microservices__rspack_import_1.ClientProxy === "undefined" ? Object : _nestjs_microservices__rspack_import_1.ClientProxy,
        typeof _nestjs_microservices__rspack_import_1.ClientProxy === "undefined" ? Object : _nestjs_microservices__rspack_import_1.ClientProxy,
        typeof _nestjs_microservices__rspack_import_1.ClientProxy === "undefined" ? Object : _nestjs_microservices__rspack_import_1.ClientProxy
    ])
], AppController);


},
"./apps/api-gateway/src/app.module.ts"(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  AppModule: () => (AppModule)
});
/* import */ var _nestjs_common__rspack_import_0 = __webpack_require__("@nestjs/common");
/* import */ var _nestjs_config__rspack_import_1 = __webpack_require__("@nestjs/config");
/* import */ var _app_controller_js__rspack_import_2 = __webpack_require__("./apps/api-gateway/src/app.controller.ts");
/* import */ var _app_service_js__rspack_import_3 = __webpack_require__("./apps/api-gateway/src/app.service.ts");
/* import */ var _auth_auth_module_js__rspack_import_4 = __webpack_require__("./apps/api-gateway/src/auth/auth.module.ts");
/* import */ var _employee_employee_module_js__rspack_import_5 = __webpack_require__("./apps/api-gateway/src/employee/employee.module.ts");
/* import */ var _attendance_attendance_module_js__rspack_import_6 = __webpack_require__("./apps/api-gateway/src/attendance/attendance.module.ts");
/* import */ var _dashboard_dashboard_module_js__rspack_import_7 = __webpack_require__("./apps/api-gateway/src/dashboard/dashboard.module.ts");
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








class AppModule {
}
AppModule = _ts_decorate([
    (0,_nestjs_common__rspack_import_0.Module)({
        imports: [
            _nestjs_config__rspack_import_1.ConfigModule.forRoot({
                isGlobal: true
            }),
            _auth_auth_module_js__rspack_import_4.AuthModule,
            _employee_employee_module_js__rspack_import_5.EmployeeModule,
            _attendance_attendance_module_js__rspack_import_6.AttendanceModule,
            _dashboard_dashboard_module_js__rspack_import_7.DashboardModule
        ],
        controllers: [
            _app_controller_js__rspack_import_2.AppController
        ],
        providers: [
            _app_service_js__rspack_import_3.AppService
        ]
    })
], AppModule);


},
"./apps/api-gateway/src/app.service.ts"(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  AppService: () => (AppService)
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

class AppService {
    getHello() {
        return 'Hello World!';
    }
}
AppService = _ts_decorate([
    (0,_nestjs_common__rspack_import_0.Injectable)()
], AppService);


},
"./apps/api-gateway/src/attendance/attendance.controller.ts"(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  AttendanceController: () => (AttendanceController)
});
/* import */ var _nestjs_common__rspack_import_0 = __webpack_require__("@nestjs/common");
/* import */ var _nestjs_swagger__rspack_import_1 = __webpack_require__("@nestjs/swagger");
/* import */ var _nestjs_platform_express__rspack_import_2 = __webpack_require__("@nestjs/platform-express");
/* import */ var multer__rspack_import_3 = __webpack_require__("multer");
/* import */ var _app_common__rspack_import_4 = __webpack_require__("./libs/common/src/index.ts");
/* import */ var _auth_guards_jwt_auth_guard_js__rspack_import_5 = __webpack_require__("./apps/api-gateway/src/auth/guards/jwt-auth.guard.ts");
/* import */ var _auth_guards_roles_guard_js__rspack_import_6 = __webpack_require__("./apps/api-gateway/src/auth/guards/roles.guard.ts");
/* import */ var _auth_decorators_roles_decorator_js__rspack_import_7 = __webpack_require__("./apps/api-gateway/src/auth/decorators/roles.decorator.ts");
/* import */ var _auth_decorators_current_user_decorator_js__rspack_import_8 = __webpack_require__("./apps/api-gateway/src/auth/decorators/current-user.decorator.ts");
/* import */ var _attendance_proxy_service_js__rspack_import_9 = __webpack_require__("./apps/api-gateway/src/attendance/attendance.proxy.service.ts");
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










const attendanceExample = {
    id: 1,
    employeeId: 1,
    attendanceDate: '2026-12-05',
    checkIn: '2026-12-05T01:00:00.000Z',
    latitude: -6.225432,
    longitude: 106.632145,
    locationAccuracy: 15,
    photoUrl: '/api/attendances/1/photo',
    createdAt: '2026-12-05T01:00:00.000Z',
    updatedAt: '2026-12-05T01:00:00.000Z'
};
const employeeExample = {
    id: 1,
    userId: 2,
    employeeId: 'EMP001',
    fullName: 'Budi Santoso',
    email: 'budi@worktrack.test',
    department: 'IT',
    position: 'Software Engineer',
    isActive: true
};
const attendanceWithEmployeeExample = {
    ...attendanceExample,
    employee: employeeExample
};
const paginationExample = {
    page: 1,
    limit: 10,
    total: 1,
    totalPages: 1
};
class AttendanceController {
    async createAttendance(userId, dto, photo) {
        if (!photo || !photo.buffer?.length) {
            throw new _nestjs_common__rspack_import_0.BadRequestException('Attendance photo is required');
        }
        const payload = {
            userId,
            latitude: dto.latitude,
            longitude: dto.longitude,
            locationAccuracy: dto.locationAccuracy,
            photo: {
                base64: photo.buffer.toString('base64'),
                mimeType: photo.mimetype
            }
        };
        return this.attendanceService.createAttendance(payload);
    }
    getTodayAttendance(userId) {
        return this.attendanceService.getTodayAttendance(userId);
    }
    findMyHistory(userId, query) {
        return this.attendanceService.findMyHistory(userId, query);
    }
    findAll(query) {
        return this.attendanceService.findAll(query);
    }
    async getAttendancePhoto(id, userId) {
        this.validateId(id);
        const photo = await this.attendanceService.getAttendancePhoto({
            attendanceId: id,
            userId
        });
        const buffer = Buffer.from(photo.base64, 'base64');
        const extension = photo.mimeType === 'image/png' ? 'png' : 'jpg';
        return new _nestjs_common__rspack_import_0.StreamableFile(buffer, {
            type: photo.mimeType,
            disposition: `inline; filename="attendance-${id}.${extension}"`,
            length: buffer.length
        });
    }
    findOne(id) {
        this.validateId(id);
        return this.attendanceService.findOne(id);
    }
    validateId(id) {
        if (!Number.isSafeInteger(id) || id <= 0) {
            throw new _nestjs_common__rspack_import_0.BadRequestException('Invalid attendance ID');
        }
    }
    constructor(attendanceService){
        _define_property(this, "attendanceService", void 0);
        this.attendanceService = attendanceService;
    }
}
_ts_decorate([
    (0,_nestjs_common__rspack_import_0.Post)(),
    (0,_auth_decorators_roles_decorator_js__rspack_import_7.Roles)(_app_common__rspack_import_4.UserRole.EMPLOYEE),
    (0,_nestjs_swagger__rspack_import_1.ApiOperation)({
        summary: 'Employee check-in',
        description: 'Submit daily attendance with photo and GPS location. Attendance date and check-in time are generated by the server.'
    }),
    (0,_nestjs_swagger__rspack_import_1.ApiConsumes)('multipart/form-data'),
    (0,_nestjs_swagger__rspack_import_1.ApiBody)({
        schema: {
            type: 'object',
            required: [
                'photo',
                'latitude',
                'longitude',
                'locationAccuracy'
            ],
            properties: {
                photo: {
                    type: 'string',
                    format: 'binary',
                    description: 'JPEG or PNG photo, maximum 5 MB'
                },
                latitude: {
                    type: 'number',
                    minimum: -90,
                    maximum: 90,
                    example: -6.225432
                },
                longitude: {
                    type: 'number',
                    minimum: -180,
                    maximum: 180,
                    example: 106.632145
                },
                locationAccuracy: {
                    type: 'number',
                    minimum: 0,
                    example: 15,
                    description: 'Location accuracy in meters'
                }
            }
        }
    }),
    (0,_nestjs_swagger__rspack_import_1.ApiCreatedResponse)({
        description: 'Attendance created successfully',
        schema: {
            allOf: [
                {
                    $ref: (0,_nestjs_swagger__rspack_import_1.getSchemaPath)(_app_common__rspack_import_4.CreateAttendanceResponseDto)
                }
            ],
            example: {
                message: 'Attendance created successfully',
                data: attendanceExample
            }
        }
    }),
    (0,_nestjs_swagger__rspack_import_1.ApiBadRequestResponse)({
        description: 'Invalid attendance data or photo',
        schema: {
            example: {
                message: 'Attendance photo is required',
                error: 'Bad Request',
                statusCode: 400
            }
        }
    }),
    (0,_nestjs_swagger__rspack_import_1.ApiConflictResponse)({
        description: 'Employee has already checked in today',
        schema: {
            example: {
                message: 'Employee has already checked in today',
                statusCode: 409
            }
        }
    }),
    (0,_nestjs_swagger__rspack_import_1.ApiResponse)({
        status: 413,
        description: 'Photo exceeds the maximum file size',
        schema: {
            example: {
                message: 'File too large',
                error: 'Payload Too Large',
                statusCode: 413
            }
        }
    }),
    (0,_nestjs_common__rspack_import_0.UseInterceptors)((0,_nestjs_platform_express__rspack_import_2.FileInterceptor)('photo', {
        storage: (0,multer__rspack_import_3.memoryStorage)(),
        limits: {
            fileSize: 5 * 1024 * 1024,
            files: 1,
            fields: 3
        },
        fileFilter: (_request, file, callback)=>{
            const allowedMimeTypes = [
                'image/jpeg',
                'image/png'
            ];
            if (!allowedMimeTypes.includes(file.mimetype)) {
                return callback(new _nestjs_common__rspack_import_0.BadRequestException('Only JPEG and PNG photos are allowed'), false);
            }
            callback(null, true);
        }
    })),
    _ts_param(0, (0,_auth_decorators_current_user_decorator_js__rspack_import_8.CurrentUser)('id')),
    _ts_param(1, (0,_nestjs_common__rspack_import_0.Body)()),
    _ts_param(2, (0,_nestjs_common__rspack_import_0.UploadedFile)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Number,
        typeof _app_common__rspack_import_4.CreateAttendanceDto === "undefined" ? Object : _app_common__rspack_import_4.CreateAttendanceDto,
        typeof Express === "undefined" || typeof Express.Multer === "undefined" || typeof Express.Multer.File === "undefined" ? Object : Express.Multer.File
    ]),
    _ts_metadata("design:returntype", Promise)
], AttendanceController.prototype, "createAttendance", null);
_ts_decorate([
    (0,_nestjs_common__rspack_import_0.Get)('today'),
    (0,_auth_decorators_roles_decorator_js__rspack_import_7.Roles)(_app_common__rspack_import_4.UserRole.EMPLOYEE),
    (0,_nestjs_swagger__rspack_import_1.ApiOperation)({
        summary: 'Get today attendance status',
        description: 'Retrieve the current employee attendance status for today.'
    }),
    (0,_nestjs_swagger__rspack_import_1.ApiOkResponse)({
        description: 'Today attendance retrieved successfully',
        content: {
            'application/json': {
                schema: {
                    $ref: (0,_nestjs_swagger__rspack_import_1.getSchemaPath)(_app_common__rspack_import_4.TodayAttendanceResponseDto)
                },
                examples: {
                    checkedIn: {
                        summary: 'Employee has checked in',
                        value: {
                            attendanceDate: '2026-12-05',
                            hasCheckedIn: true,
                            status: 'CHECKED_IN',
                            data: attendanceExample
                        }
                    },
                    notCheckedIn: {
                        summary: 'Employee has not checked in',
                        value: {
                            attendanceDate: '2026-12-05',
                            hasCheckedIn: false,
                            status: 'NOT_CHECKED_IN',
                            data: null
                        }
                    }
                }
            }
        }
    }),
    _ts_param(0, (0,_auth_decorators_current_user_decorator_js__rspack_import_8.CurrentUser)('id')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Number
    ]),
    _ts_metadata("design:returntype", void 0)
], AttendanceController.prototype, "getTodayAttendance", null);
_ts_decorate([
    (0,_nestjs_common__rspack_import_0.Get)('me'),
    (0,_auth_decorators_roles_decorator_js__rspack_import_7.Roles)(_app_common__rspack_import_4.UserRole.EMPLOYEE),
    (0,_nestjs_swagger__rspack_import_1.ApiOperation)({
        summary: 'Get personal attendance history',
        description: 'Retrieve the authenticated employee attendance history with pagination and date filtering.'
    }),
    (0,_nestjs_swagger__rspack_import_1.ApiOkResponse)({
        description: 'Attendance history retrieved successfully',
        schema: {
            allOf: [
                {
                    $ref: (0,_nestjs_swagger__rspack_import_1.getSchemaPath)(_app_common__rspack_import_4.MyAttendanceListResponseDto)
                }
            ],
            example: {
                data: [
                    attendanceExample
                ],
                meta: paginationExample
            }
        }
    }),
    (0,_nestjs_swagger__rspack_import_1.ApiBadRequestResponse)({
        description: 'Invalid query parameters or date range',
        schema: {
            example: {
                message: 'startDate must not be after endDate',
                statusCode: 400
            }
        }
    }),
    _ts_param(0, (0,_auth_decorators_current_user_decorator_js__rspack_import_8.CurrentUser)('id')),
    _ts_param(1, (0,_nestjs_common__rspack_import_0.Query)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Number,
        typeof _app_common__rspack_import_4.QueryMyAttendanceDto === "undefined" ? Object : _app_common__rspack_import_4.QueryMyAttendanceDto
    ]),
    _ts_metadata("design:returntype", void 0)
], AttendanceController.prototype, "findMyHistory", null);
_ts_decorate([
    (0,_nestjs_common__rspack_import_0.Get)(),
    (0,_auth_decorators_roles_decorator_js__rspack_import_7.Roles)(_app_common__rspack_import_4.UserRole.HRD),
    (0,_nestjs_swagger__rspack_import_1.ApiOperation)({
        summary: 'Get all employee attendances',
        description: 'Retrieve attendance records with employee information, pagination, search, and filtering. HRD only.'
    }),
    (0,_nestjs_swagger__rspack_import_1.ApiOkResponse)({
        description: 'Attendances retrieved successfully',
        schema: {
            allOf: [
                {
                    $ref: (0,_nestjs_swagger__rspack_import_1.getSchemaPath)(_app_common__rspack_import_4.AttendanceListResponseDto)
                }
            ],
            example: {
                data: [
                    attendanceWithEmployeeExample
                ],
                meta: paginationExample
            }
        }
    }),
    (0,_nestjs_swagger__rspack_import_1.ApiBadRequestResponse)({
        description: 'Invalid query parameters',
        schema: {
            example: {
                message: [
                    'page must not be less than 1',
                    'limit must not be greater than 100'
                ],
                error: 'Bad Request',
                statusCode: 400
            }
        }
    }),
    _ts_param(0, (0,_nestjs_common__rspack_import_0.Query)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _app_common__rspack_import_4.QueryAttendanceDto === "undefined" ? Object : _app_common__rspack_import_4.QueryAttendanceDto
    ]),
    _ts_metadata("design:returntype", void 0)
], AttendanceController.prototype, "findAll", null);
_ts_decorate([
    (0,_nestjs_common__rspack_import_0.Get)(':id/photo'),
    (0,_auth_decorators_roles_decorator_js__rspack_import_7.Roles)(_app_common__rspack_import_4.UserRole.HRD, _app_common__rspack_import_4.UserRole.EMPLOYEE),
    (0,_nestjs_swagger__rspack_import_1.ApiOperation)({
        summary: 'Get attendance photo',
        description: 'Retrieve an attendance photo. HRD can access employee attendance photos, while employees can only access their own.'
    }),
    (0,_nestjs_swagger__rspack_import_1.ApiParam)({
        name: 'id',
        description: 'Attendance primary key',
        example: 1,
        type: Number
    }),
    (0,_nestjs_swagger__rspack_import_1.ApiProduces)('image/jpeg', 'image/png'),
    (0,_nestjs_swagger__rspack_import_1.ApiOkResponse)({
        description: 'Attendance photo retrieved successfully',
        content: {
            'image/jpeg': {
                schema: {
                    type: 'string',
                    format: 'binary'
                }
            },
            'image/png': {
                schema: {
                    type: 'string',
                    format: 'binary'
                }
            }
        }
    }),
    (0,_nestjs_swagger__rspack_import_1.ApiBadRequestResponse)({
        description: 'Invalid attendance ID',
        content: {
            'application/json': {
                schema: {
                    example: {
                        message: 'Invalid attendance ID',
                        error: 'Bad Request',
                        statusCode: 400
                    }
                }
            }
        }
    }),
    (0,_nestjs_swagger__rspack_import_1.ApiUnauthorizedResponse)({
        description: 'Invalid or expired access token',
        content: {
            'application/json': {
                schema: {
                    example: {
                        message: 'Unauthorized',
                        statusCode: 401
                    }
                }
            }
        }
    }),
    (0,_nestjs_swagger__rspack_import_1.ApiForbiddenResponse)({
        description: 'Access to this photo is forbidden',
        content: {
            'application/json': {
                schema: {
                    example: {
                        message: 'Access denied',
                        statusCode: 403
                    }
                }
            }
        }
    }),
    (0,_nestjs_swagger__rspack_import_1.ApiNotFoundResponse)({
        description: 'Attendance or photo not found',
        content: {
            'application/json': {
                schema: {
                    example: {
                        message: 'Attendance photo not found',
                        statusCode: 404
                    }
                }
            }
        }
    }),
    (0,_nestjs_common__rspack_import_0.Header)('Cache-Control', 'private, no-store'),
    (0,_nestjs_common__rspack_import_0.Header)('X-Content-Type-Options', 'nosniff'),
    _ts_param(0, (0,_nestjs_common__rspack_import_0.Param)('id', _nestjs_common__rspack_import_0.ParseIntPipe)),
    _ts_param(1, (0,_auth_decorators_current_user_decorator_js__rspack_import_8.CurrentUser)('id')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Number,
        Number
    ]),
    _ts_metadata("design:returntype", Promise)
], AttendanceController.prototype, "getAttendancePhoto", null);
_ts_decorate([
    (0,_nestjs_common__rspack_import_0.Get)(':id'),
    (0,_auth_decorators_roles_decorator_js__rspack_import_7.Roles)(_app_common__rspack_import_4.UserRole.HRD),
    (0,_nestjs_swagger__rspack_import_1.ApiOperation)({
        summary: 'Get attendance detail',
        description: 'Retrieve detailed attendance information including employee profile, check-in time, location, and photo URL. HRD only.'
    }),
    (0,_nestjs_swagger__rspack_import_1.ApiParam)({
        name: 'id',
        description: 'Attendance primary key',
        example: 1,
        type: Number
    }),
    (0,_nestjs_swagger__rspack_import_1.ApiOkResponse)({
        description: 'Attendance retrieved successfully',
        schema: {
            allOf: [
                {
                    $ref: (0,_nestjs_swagger__rspack_import_1.getSchemaPath)(_app_common__rspack_import_4.AttendanceDetailResponseDto)
                }
            ],
            example: {
                data: attendanceWithEmployeeExample
            }
        }
    }),
    (0,_nestjs_swagger__rspack_import_1.ApiBadRequestResponse)({
        description: 'Invalid attendance ID',
        schema: {
            example: {
                message: 'Invalid attendance ID',
                error: 'Bad Request',
                statusCode: 400
            }
        }
    }),
    (0,_nestjs_swagger__rspack_import_1.ApiNotFoundResponse)({
        description: 'Attendance not found',
        schema: {
            example: {
                message: 'Attendance not found',
                statusCode: 404
            }
        }
    }),
    _ts_param(0, (0,_nestjs_common__rspack_import_0.Param)('id', _nestjs_common__rspack_import_0.ParseIntPipe)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Number
    ]),
    _ts_metadata("design:returntype", void 0)
], AttendanceController.prototype, "findOne", null);
AttendanceController = _ts_decorate([
    (0,_nestjs_swagger__rspack_import_1.ApiTags)('Attendance'),
    (0,_nestjs_swagger__rspack_import_1.ApiBearerAuth)(),
    (0,_nestjs_swagger__rspack_import_1.ApiExtraModels)(_app_common__rspack_import_4.AttendanceResponseDto, _app_common__rspack_import_4.AttendanceEmployeeDto, _app_common__rspack_import_4.AttendanceWithEmployeeResponseDto, _app_common__rspack_import_4.CreateAttendanceResponseDto, _app_common__rspack_import_4.TodayAttendanceResponseDto, _app_common__rspack_import_4.AttendanceDetailResponseDto, _app_common__rspack_import_4.MyAttendanceListResponseDto, _app_common__rspack_import_4.AttendanceListResponseDto, _app_common__rspack_import_4.PaginationMetaDto),
    (0,_nestjs_swagger__rspack_import_1.ApiUnauthorizedResponse)({
        description: 'Invalid or expired access token',
        schema: {
            example: {
                message: 'Unauthorized',
                statusCode: 401
            }
        }
    }),
    (0,_nestjs_swagger__rspack_import_1.ApiForbiddenResponse)({
        description: 'Insufficient permissions',
        schema: {
            example: {
                message: 'Forbidden resource',
                error: 'Forbidden',
                statusCode: 403
            }
        }
    }),
    (0,_nestjs_common__rspack_import_0.Controller)('attendances'),
    (0,_nestjs_common__rspack_import_0.UseGuards)(_auth_guards_jwt_auth_guard_js__rspack_import_5.JwtAuthGuard, _auth_guards_roles_guard_js__rspack_import_6.RolesGuard),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _attendance_proxy_service_js__rspack_import_9.AttendanceProxyService === "undefined" ? Object : _attendance_proxy_service_js__rspack_import_9.AttendanceProxyService
    ])
], AttendanceController);


},
"./apps/api-gateway/src/attendance/attendance.module.ts"(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  AttendanceModule: () => (AttendanceModule)
});
/* import */ var _nestjs_common__rspack_import_0 = __webpack_require__("@nestjs/common");
/* import */ var _nestjs_config__rspack_import_1 = __webpack_require__("@nestjs/config");
/* import */ var _nestjs_microservices__rspack_import_2 = __webpack_require__("@nestjs/microservices");
/* import */ var _auth_auth_module_js__rspack_import_3 = __webpack_require__("./apps/api-gateway/src/auth/auth.module.ts");
/* import */ var _attendance_controller_js__rspack_import_4 = __webpack_require__("./apps/api-gateway/src/attendance/attendance.controller.ts");
/* import */ var _attendance_proxy_service_js__rspack_import_5 = __webpack_require__("./apps/api-gateway/src/attendance/attendance.proxy.service.ts");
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






class AttendanceModule {
}
AttendanceModule = _ts_decorate([
    (0,_nestjs_common__rspack_import_0.Module)({
        imports: [
            _auth_auth_module_js__rspack_import_3.AuthModule,
            _nestjs_microservices__rspack_import_2.ClientsModule.registerAsync([
                {
                    name: 'ATTENDANCE_SERVICE',
                    imports: [
                        _nestjs_config__rspack_import_1.ConfigModule
                    ],
                    inject: [
                        _nestjs_config__rspack_import_1.ConfigService
                    ],
                    useFactory: (configService)=>({
                            transport: _nestjs_microservices__rspack_import_2.Transport.TCP,
                            options: {
                                host: configService.get('ATTENDANCE_SERVICE_HOST', '127.0.0.1'),
                                port: Number(configService.get('ATTENDANCE_SERVICE_PORT', 3003))
                            }
                        })
                }
            ])
        ],
        controllers: [
            _attendance_controller_js__rspack_import_4.AttendanceController
        ],
        providers: [
            _attendance_proxy_service_js__rspack_import_5.AttendanceProxyService
        ],
        exports: [
            _attendance_proxy_service_js__rspack_import_5.AttendanceProxyService,
            _nestjs_microservices__rspack_import_2.ClientsModule
        ]
    })
], AttendanceModule);


},
"./apps/api-gateway/src/attendance/attendance.proxy.service.ts"(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  AttendanceProxyService: () => (AttendanceProxyService)
});
/* import */ var _nestjs_common__rspack_import_0 = __webpack_require__("@nestjs/common");
/* import */ var _nestjs_microservices__rspack_import_1 = __webpack_require__("@nestjs/microservices");
/* import */ var rxjs__rspack_import_2 = __webpack_require__("rxjs");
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



class AttendanceProxyService {
    async createAttendance(payload) {
        return this.sendRequest('attendance_create', payload, 15000);
    }
    async getTodayAttendance(userId) {
        return this.sendRequest('attendance_today', {
            userId
        });
    }
    async findMyHistory(userId, query) {
        return this.sendRequest('attendance_find_my_history', {
            userId,
            query
        });
    }
    async findAll(query) {
        return this.sendRequest('attendance_find_all', query);
    }
    async findOne(id) {
        return this.sendRequest('attendance_find_one', {
            id
        });
    }
    async getAttendancePhoto(payload) {
        return this.sendRequest('attendance_get_photo', payload, 15000);
    }
    async sendRequest(command, payload, timeoutMs = 5000) {
        try {
            return await (0,rxjs__rspack_import_2.firstValueFrom)(this.attendanceClient.send({
                cmd: command
            }, payload).pipe((0,rxjs__rspack_import_2.timeout)(timeoutMs)));
        } catch (error) {
            this.handleRpcError(error);
        }
    }
    handleRpcError(error) {
        if (error instanceof rxjs__rspack_import_2.TimeoutError) {
            throw new _nestjs_common__rspack_import_0.GatewayTimeoutException('Attendance Service request timed out');
        }
        const rpcError = error;
        if (rpcError?.code === 'ECONNREFUSED' || rpcError?.code === 'ECONNRESET') {
            throw new _nestjs_common__rspack_import_0.ServiceUnavailableException('Attendance Service is unavailable');
        }
        const statusCode = rpcError?.statusCode;
        if (typeof statusCode === 'number' && statusCode >= 400 && statusCode < 500) {
            throw new _nestjs_common__rspack_import_0.HttpException(rpcError?.message ?? 'Request failed', statusCode);
        }
        throw new _nestjs_common__rspack_import_0.InternalServerErrorException('Internal server error');
    }
    constructor(attendanceClient){
        _define_property(this, "attendanceClient", void 0);
        this.attendanceClient = attendanceClient;
    }
}
AttendanceProxyService = _ts_decorate([
    (0,_nestjs_common__rspack_import_0.Injectable)(),
    _ts_param(0, (0,_nestjs_common__rspack_import_0.Inject)('ATTENDANCE_SERVICE')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _nestjs_microservices__rspack_import_1.ClientProxy === "undefined" ? Object : _nestjs_microservices__rspack_import_1.ClientProxy
    ])
], AttendanceProxyService);


},
"./apps/api-gateway/src/auth/auth.controller.ts"(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  AuthController: () => (AuthController)
});
/* import */ var _nestjs_common__rspack_import_0 = __webpack_require__("@nestjs/common");
/* import */ var _nestjs_swagger__rspack_import_1 = __webpack_require__("@nestjs/swagger");
/* import */ var _app_common__rspack_import_2 = __webpack_require__("./libs/common/src/index.ts");
/* import */ var _auth_service_js__rspack_import_3 = __webpack_require__("./apps/api-gateway/src/auth/auth.service.ts");
/* import */ var _guards_jwt_auth_guard_js__rspack_import_4 = __webpack_require__("./apps/api-gateway/src/auth/guards/jwt-auth.guard.ts");
/* import */ var _decorators_current_user_decorator_js__rspack_import_5 = __webpack_require__("./apps/api-gateway/src/auth/decorators/current-user.decorator.ts");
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






class AuthController {
    login(loginDto) {
        return this.authService.login(loginDto);
    }
    getProfile(user) {
        return user;
    }
    constructor(authService){
        _define_property(this, "authService", void 0);
        this.authService = authService;
    }
}
_ts_decorate([
    (0,_nestjs_common__rspack_import_0.Post)('login'),
    (0,_nestjs_common__rspack_import_0.HttpCode)(_nestjs_common__rspack_import_0.HttpStatus.OK),
    (0,_nestjs_swagger__rspack_import_1.ApiOperation)({
        summary: 'Login',
        description: 'Authenticate using employee ID (NIK) or email and password.'
    }),
    (0,_nestjs_swagger__rspack_import_1.ApiBody)({
        type: _app_common__rspack_import_2.LoginDto
    }),
    (0,_nestjs_swagger__rspack_import_1.ApiOkResponse)({
        description: 'Login successful',
        type: _app_common__rspack_import_2.LoginResponseDto
    }),
    (0,_nestjs_swagger__rspack_import_1.ApiBadRequestResponse)({
        description: 'Invalid request body',
        schema: {
            example: {
                message: [
                    'identifier should not be empty',
                    'password should not be empty'
                ],
                error: 'Bad Request',
                statusCode: 400
            }
        }
    }),
    (0,_nestjs_swagger__rspack_import_1.ApiUnauthorizedResponse)({
        description: 'Invalid credentials or inactive account',
        schema: {
            example: {
                message: 'Invalid credentials',
                statusCode: 401
            }
        }
    }),
    _ts_param(0, (0,_nestjs_common__rspack_import_0.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _app_common__rspack_import_2.LoginDto === "undefined" ? Object : _app_common__rspack_import_2.LoginDto
    ]),
    _ts_metadata("design:returntype", void 0)
], AuthController.prototype, "login", null);
_ts_decorate([
    (0,_nestjs_common__rspack_import_0.Get)('profile'),
    (0,_nestjs_common__rspack_import_0.UseGuards)(_guards_jwt_auth_guard_js__rspack_import_4.JwtAuthGuard),
    (0,_nestjs_swagger__rspack_import_1.ApiBearerAuth)(),
    (0,_nestjs_swagger__rspack_import_1.ApiOperation)({
        summary: 'Get current user profile',
        description: 'Retrieve authenticated user information from the database.'
    }),
    (0,_nestjs_swagger__rspack_import_1.ApiOkResponse)({
        description: 'User profile retrieved successfully',
        type: _app_common__rspack_import_2.ProfileResponseDto
    }),
    (0,_nestjs_swagger__rspack_import_1.ApiUnauthorizedResponse)({
        description: 'Invalid or expired access token',
        schema: {
            example: {
                message: 'Unauthorized',
                statusCode: 401
            }
        }
    }),
    _ts_param(0, (0,_decorators_current_user_decorator_js__rspack_import_5.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Object
    ]),
    _ts_metadata("design:returntype", void 0)
], AuthController.prototype, "getProfile", null);
AuthController = _ts_decorate([
    (0,_nestjs_swagger__rspack_import_1.ApiTags)('Authentication'),
    (0,_nestjs_common__rspack_import_0.Controller)('auth'),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _auth_service_js__rspack_import_3.AuthService === "undefined" ? Object : _auth_service_js__rspack_import_3.AuthService
    ])
], AuthController);


},
"./apps/api-gateway/src/auth/auth.module.ts"(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  AuthModule: () => (AuthModule)
});
/* import */ var _nestjs_common__rspack_import_0 = __webpack_require__("@nestjs/common");
/* import */ var _nestjs_microservices__rspack_import_1 = __webpack_require__("@nestjs/microservices");
/* import */ var _nestjs_config__rspack_import_2 = __webpack_require__("@nestjs/config");
/* import */ var _nestjs_passport__rspack_import_3 = __webpack_require__("@nestjs/passport");
/* import */ var _auth_controller_js__rspack_import_4 = __webpack_require__("./apps/api-gateway/src/auth/auth.controller.ts");
/* import */ var _auth_service_js__rspack_import_5 = __webpack_require__("./apps/api-gateway/src/auth/auth.service.ts");
/* import */ var _jwt_strategy_js__rspack_import_6 = __webpack_require__("./apps/api-gateway/src/auth/jwt.strategy.ts");
/* import */ var _guards_jwt_auth_guard_js__rspack_import_7 = __webpack_require__("./apps/api-gateway/src/auth/guards/jwt-auth.guard.ts");
/* import */ var _guards_roles_guard_js__rspack_import_8 = __webpack_require__("./apps/api-gateway/src/auth/guards/roles.guard.ts");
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









class AuthModule {
}
AuthModule = _ts_decorate([
    (0,_nestjs_common__rspack_import_0.Module)({
        imports: [
            _nestjs_config__rspack_import_2.ConfigModule,
            _nestjs_passport__rspack_import_3.PassportModule.register({
                defaultStrategy: 'jwt'
            }),
            _nestjs_microservices__rspack_import_1.ClientsModule.registerAsync([
                {
                    name: 'AUTH_SERVICE',
                    imports: [
                        _nestjs_config__rspack_import_2.ConfigModule
                    ],
                    inject: [
                        _nestjs_config__rspack_import_2.ConfigService
                    ],
                    useFactory: (config)=>({
                            transport: _nestjs_microservices__rspack_import_1.Transport.TCP,
                            options: {
                                host: config.get('AUTH_SERVICE_HOST', '127.0.0.1'),
                                port: Number(config.get('AUTH_SERVICE_PORT', 3001))
                            }
                        })
                }
            ])
        ],
        controllers: [
            _auth_controller_js__rspack_import_4.AuthController
        ],
        providers: [
            _auth_service_js__rspack_import_5.AuthService,
            _jwt_strategy_js__rspack_import_6.JwtStrategy,
            _guards_jwt_auth_guard_js__rspack_import_7.JwtAuthGuard,
            _guards_roles_guard_js__rspack_import_8.RolesGuard
        ],
        exports: [
            _auth_service_js__rspack_import_5.AuthService,
            _nestjs_microservices__rspack_import_1.ClientsModule,
            _nestjs_passport__rspack_import_3.PassportModule,
            _guards_jwt_auth_guard_js__rspack_import_7.JwtAuthGuard,
            _guards_roles_guard_js__rspack_import_8.RolesGuard
        ]
    })
], AuthModule);


},
"./apps/api-gateway/src/auth/auth.service.ts"(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  AuthService: () => (AuthService)
});
/* import */ var _nestjs_common__rspack_import_0 = __webpack_require__("@nestjs/common");
/* import */ var _nestjs_microservices__rspack_import_1 = __webpack_require__("@nestjs/microservices");
/* import */ var rxjs__rspack_import_2 = __webpack_require__("rxjs");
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



class AuthService {
    async login(loginDto) {
        try {
            return await (0,rxjs__rspack_import_2.firstValueFrom)(this.authClient.send({
                cmd: 'auth_login'
            }, loginDto).pipe((0,rxjs__rspack_import_2.timeout)(5000)));
        } catch (error) {
            this.handleRpcError(error);
        }
    }
    async getProfile(userId) {
        try {
            return await (0,rxjs__rspack_import_2.firstValueFrom)(this.authClient.send({
                cmd: 'auth_profile'
            }, {
                userId
            }).pipe((0,rxjs__rspack_import_2.timeout)(5000)));
        } catch (error) {
            this.handleRpcError(error);
        }
    }
    handleRpcError(error) {
        if (error instanceof rxjs__rspack_import_2.TimeoutError) {
            throw new _nestjs_common__rspack_import_0.GatewayTimeoutException('Auth Service request timed out');
        }
        const rpcError = error;
        if (rpcError?.code === 'ECONNREFUSED' || rpcError?.code === 'ECONNRESET') {
            throw new _nestjs_common__rspack_import_0.ServiceUnavailableException('Auth Service is unavailable');
        }
        const statusCode = rpcError?.statusCode;
        if (typeof statusCode === 'number' && statusCode >= 400 && statusCode < 500) {
            throw new _nestjs_common__rspack_import_0.HttpException(rpcError?.message ?? 'Authentication failed', statusCode);
        }
        throw new _nestjs_common__rspack_import_0.HttpException('Internal server error', _nestjs_common__rspack_import_0.HttpStatus.INTERNAL_SERVER_ERROR);
    }
    constructor(authClient){
        _define_property(this, "authClient", void 0);
        this.authClient = authClient;
    }
}
AuthService = _ts_decorate([
    (0,_nestjs_common__rspack_import_0.Injectable)(),
    _ts_param(0, (0,_nestjs_common__rspack_import_0.Inject)('AUTH_SERVICE')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _nestjs_microservices__rspack_import_1.ClientProxy === "undefined" ? Object : _nestjs_microservices__rspack_import_1.ClientProxy
    ])
], AuthService);


},
"./apps/api-gateway/src/auth/decorators/current-user.decorator.ts"(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  CurrentUser: () => (CurrentUser)
});
/* import */ var _nestjs_common__rspack_import_0 = __webpack_require__("@nestjs/common");

const CurrentUser = (0,_nestjs_common__rspack_import_0.createParamDecorator)((data, context)=>{
    const request = context.switchToHttp().getRequest();
    const user = request.user;
    return data ? user?.[data] : user;
});


},
"./apps/api-gateway/src/auth/decorators/roles.decorator.ts"(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  ROLES_KEY: () => (ROLES_KEY),
  Roles: () => (Roles)
});
/* import */ var _nestjs_common__rspack_import_0 = __webpack_require__("@nestjs/common");

const ROLES_KEY = 'roles';
const Roles = (...roles)=>(0,_nestjs_common__rspack_import_0.SetMetadata)(ROLES_KEY, roles);


},
"./apps/api-gateway/src/auth/guards/jwt-auth.guard.ts"(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  JwtAuthGuard: () => (JwtAuthGuard)
});
/* import */ var _nestjs_common__rspack_import_0 = __webpack_require__("@nestjs/common");
/* import */ var _nestjs_passport__rspack_import_1 = __webpack_require__("@nestjs/passport");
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


class JwtAuthGuard extends (0,_nestjs_passport__rspack_import_1.AuthGuard)('jwt') {
}
JwtAuthGuard = _ts_decorate([
    (0,_nestjs_common__rspack_import_0.Injectable)()
], JwtAuthGuard);


},
"./apps/api-gateway/src/auth/guards/roles.guard.ts"(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  RolesGuard: () => (RolesGuard)
});
/* import */ var _nestjs_common__rspack_import_0 = __webpack_require__("@nestjs/common");
/* import */ var _nestjs_core__rspack_import_1 = __webpack_require__("@nestjs/core");
/* import */ var _decorators_roles_decorator_js__rspack_import_2 = __webpack_require__("./apps/api-gateway/src/auth/decorators/roles.decorator.ts");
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



class RolesGuard {
    canActivate(context) {
        const requiredRoles = this.reflector.getAllAndOverride(_decorators_roles_decorator_js__rspack_import_2.ROLES_KEY, [
            context.getHandler(),
            context.getClass()
        ]);
        if (!requiredRoles || requiredRoles.length === 0) {
            return true;
        }
        const request = context.switchToHttp().getRequest();
        const user = request.user;
        if (!user) {
            throw new _nestjs_common__rspack_import_0.UnauthorizedException('Authentication required');
        }
        if (!requiredRoles.includes(user.role)) {
            throw new _nestjs_common__rspack_import_0.ForbiddenException('You do not have permission to access this resource');
        }
        return true;
    }
    constructor(reflector){
        _define_property(this, "reflector", void 0);
        this.reflector = reflector;
    }
}
RolesGuard = _ts_decorate([
    (0,_nestjs_common__rspack_import_0.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _nestjs_core__rspack_import_1.Reflector === "undefined" ? Object : _nestjs_core__rspack_import_1.Reflector
    ])
], RolesGuard);


},
"./apps/api-gateway/src/auth/jwt.strategy.ts"(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  JwtStrategy: () => (JwtStrategy)
});
/* import */ var _nestjs_common__rspack_import_0 = __webpack_require__("@nestjs/common");
/* import */ var _nestjs_config__rspack_import_1 = __webpack_require__("@nestjs/config");
/* import */ var _nestjs_passport__rspack_import_2 = __webpack_require__("@nestjs/passport");
/* import */ var passport_jwt__rspack_import_3 = __webpack_require__("passport-jwt");
/* import */ var _auth_service_js__rspack_import_4 = __webpack_require__("./apps/api-gateway/src/auth/auth.service.ts");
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





class JwtStrategy extends (0,_nestjs_passport__rspack_import_2.PassportStrategy)(passport_jwt__rspack_import_3.Strategy) {
    async validate(payload) {
        if (!Number.isInteger(payload.sub) || payload.sub <= 0) {
            throw new _nestjs_common__rspack_import_0.UnauthorizedException('Invalid token payload');
        }
        const user = await this.authService.getProfile(payload.sub);
        if (!user || !user.isActive) {
            throw new _nestjs_common__rspack_import_0.UnauthorizedException('User not found or inactive');
        }
        return user;
    }
    constructor(configService, authService){
        super({
            jwtFromRequest: passport_jwt__rspack_import_3.ExtractJwt.fromAuthHeaderAsBearerToken(),
            ignoreExpiration: false,
            secretOrKey: configService.getOrThrow('JWT_SECRET'),
            algorithms: [
                'HS256'
            ]
        }), _define_property(this, "authService", void 0), this.authService = authService;
    }
}
JwtStrategy = _ts_decorate([
    (0,_nestjs_common__rspack_import_0.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _nestjs_config__rspack_import_1.ConfigService === "undefined" ? Object : _nestjs_config__rspack_import_1.ConfigService,
        typeof _auth_service_js__rspack_import_4.AuthService === "undefined" ? Object : _auth_service_js__rspack_import_4.AuthService
    ])
], JwtStrategy);


},
"./apps/api-gateway/src/dashboard/dashboard.controller.ts"(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  DashboardController: () => (DashboardController)
});
/* import */ var _nestjs_common__rspack_import_0 = __webpack_require__("@nestjs/common");
/* import */ var _nestjs_swagger__rspack_import_1 = __webpack_require__("@nestjs/swagger");
/* import */ var _app_common__rspack_import_2 = __webpack_require__("./libs/common/src/index.ts");
/* import */ var _auth_guards_jwt_auth_guard_js__rspack_import_3 = __webpack_require__("./apps/api-gateway/src/auth/guards/jwt-auth.guard.ts");
/* import */ var _auth_guards_roles_guard_js__rspack_import_4 = __webpack_require__("./apps/api-gateway/src/auth/guards/roles.guard.ts");
/* import */ var _auth_decorators_roles_decorator_js__rspack_import_5 = __webpack_require__("./apps/api-gateway/src/auth/decorators/roles.decorator.ts");
/* import */ var _auth_decorators_current_user_decorator_js__rspack_import_6 = __webpack_require__("./apps/api-gateway/src/auth/decorators/current-user.decorator.ts");
/* import */ var _dashboard_proxy_service_js__rspack_import_7 = __webpack_require__("./apps/api-gateway/src/dashboard/dashboard.proxy.service.ts");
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








const employeeExample = {
    id: 1,
    employeeId: 'EMP001',
    fullName: 'Budi Santoso',
    department: 'IT',
    position: 'Software Engineer'
};
const attendanceExample = {
    id: 1,
    employeeId: 1,
    attendanceDate: '2026-12-05',
    checkIn: '2026-12-05T01:00:00.000Z',
    photoUrl: '/api/attendances/1/photo',
    createdAt: '2026-12-05T01:00:00.000Z',
    updatedAt: '2026-12-05T01:00:00.000Z'
};
const employeeDashboardExample = {
    employee: employeeExample,
    attendanceDate: '2026-12-05',
    summary: {
        hasCheckedIn: true,
        status: 'CHECKED_IN',
        checkIn: '2026-12-05T01:00:00.000Z',
        monthlyAttendance: 5,
        lastAttendanceDate: '2026-12-05'
    },
    todayAttendance: attendanceExample,
    recentAttendances: [
        attendanceExample,
        {
            ...attendanceExample,
            id: 2,
            attendanceDate: '2026-12-04',
            checkIn: '2026-12-04T01:05:00.000Z',
            photoUrl: '/api/attendances/2/photo',
            createdAt: '2026-12-04T01:05:00.000Z',
            updatedAt: '2026-12-04T01:05:00.000Z'
        }
    ]
};
const hrdDashboardExample = {
    attendanceDate: '2026-12-05',
    summary: {
        totalEmployees: 5,
        activeEmployees: 4,
        inactiveEmployees: 1,
        checkedInToday: 3,
        notCheckedInToday: 1,
        attendanceRate: 75
    },
    attendanceTrend: [
        {
            date: '2026-11-29',
            total: 0
        },
        {
            date: '2026-11-30',
            total: 0
        },
        {
            date: '2026-12-01',
            total: 4
        },
        {
            date: '2026-12-02',
            total: 3
        },
        {
            date: '2026-12-03',
            total: 4
        },
        {
            date: '2026-12-04',
            total: 4
        },
        {
            date: '2026-12-05',
            total: 3
        }
    ],
    departmentSummary: [
        {
            department: 'IT',
            totalEmployees: 2,
            checkedIn: 2,
            notCheckedIn: 0,
            attendanceRate: 100
        },
        {
            department: 'Finance',
            totalEmployees: 1,
            checkedIn: 1,
            notCheckedIn: 0,
            attendanceRate: 100
        },
        {
            department: 'Marketing',
            totalEmployees: 1,
            checkedIn: 0,
            notCheckedIn: 1,
            attendanceRate: 0
        }
    ],
    recentAttendances: [
        {
            id: 1,
            attendanceDate: '2026-12-05',
            checkIn: '2026-12-05T01:00:00.000Z',
            photoUrl: '/api/attendances/1/photo',
            employee: employeeExample
        }
    ]
};
class DashboardController {
    getEmployeeDashboard(userId) {
        return this.dashboardService.getEmployeeDashboard(userId);
    }
    getHrdDashboard(userId) {
        return this.dashboardService.getHrdDashboard(userId);
    }
    constructor(dashboardService){
        _define_property(this, "dashboardService", void 0);
        this.dashboardService = dashboardService;
    }
}
_ts_decorate([
    (0,_nestjs_common__rspack_import_0.Get)('employee'),
    (0,_auth_decorators_roles_decorator_js__rspack_import_5.Roles)(_app_common__rspack_import_2.UserRole.EMPLOYEE),
    (0,_nestjs_swagger__rspack_import_1.ApiOperation)({
        summary: 'Get employee dashboard',
        description: 'Retrieve employee profile, today attendance status, monthly attendance summary, and recent attendance history.'
    }),
    (0,_nestjs_swagger__rspack_import_1.ApiOkResponse)({
        description: 'Employee dashboard retrieved successfully',
        content: {
            'application/json': {
                schema: {
                    $ref: (0,_nestjs_swagger__rspack_import_1.getSchemaPath)(_app_common__rspack_import_2.EmployeeDashboardResponseDto)
                },
                examples: {
                    checkedIn: {
                        summary: 'Employee has checked in today',
                        value: employeeDashboardExample
                    },
                    notCheckedIn: {
                        summary: 'Employee has not checked in today',
                        value: {
                            ...employeeDashboardExample,
                            summary: {
                                hasCheckedIn: false,
                                status: 'NOT_CHECKED_IN',
                                checkIn: null,
                                monthlyAttendance: 4,
                                lastAttendanceDate: '2026-12-04'
                            },
                            todayAttendance: null,
                            recentAttendances: employeeDashboardExample.recentAttendances.slice(1)
                        }
                    },
                    newEmployee: {
                        summary: 'Employee has no attendance records',
                        value: {
                            ...employeeDashboardExample,
                            summary: {
                                hasCheckedIn: false,
                                status: 'NOT_CHECKED_IN',
                                checkIn: null,
                                monthlyAttendance: 0,
                                lastAttendanceDate: null
                            },
                            todayAttendance: null,
                            recentAttendances: []
                        }
                    }
                }
            }
        }
    }),
    _ts_param(0, (0,_auth_decorators_current_user_decorator_js__rspack_import_6.CurrentUser)('id')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Number
    ]),
    _ts_metadata("design:returntype", void 0)
], DashboardController.prototype, "getEmployeeDashboard", null);
_ts_decorate([
    (0,_nestjs_common__rspack_import_0.Get)('hrd'),
    (0,_auth_decorators_roles_decorator_js__rspack_import_5.Roles)(_app_common__rspack_import_2.UserRole.HRD),
    (0,_nestjs_swagger__rspack_import_1.ApiOperation)({
        summary: 'Get HRD dashboard',
        description: 'Retrieve employee statistics, today attendance rate, seven-day attendance trend, department summary, and recent attendance records. HRD only.'
    }),
    (0,_nestjs_swagger__rspack_import_1.ApiOkResponse)({
        description: 'HRD dashboard retrieved successfully',
        schema: {
            allOf: [
                {
                    $ref: (0,_nestjs_swagger__rspack_import_1.getSchemaPath)(_app_common__rspack_import_2.HrdDashboardResponseDto)
                }
            ],
            example: hrdDashboardExample
        }
    }),
    _ts_param(0, (0,_auth_decorators_current_user_decorator_js__rspack_import_6.CurrentUser)('id')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Number
    ]),
    _ts_metadata("design:returntype", void 0)
], DashboardController.prototype, "getHrdDashboard", null);
DashboardController = _ts_decorate([
    (0,_nestjs_swagger__rspack_import_1.ApiTags)('Dashboard'),
    (0,_nestjs_swagger__rspack_import_1.ApiBearerAuth)(),
    (0,_nestjs_swagger__rspack_import_1.ApiExtraModels)(_app_common__rspack_import_2.DashboardAttendanceDto, _app_common__rspack_import_2.DashboardEmployeeDto, _app_common__rspack_import_2.EmployeeDashboardSummaryDto, _app_common__rspack_import_2.EmployeeDashboardResponseDto, _app_common__rspack_import_2.HrdDashboardSummaryDto, _app_common__rspack_import_2.AttendanceTrendDto, _app_common__rspack_import_2.DepartmentSummaryDto, _app_common__rspack_import_2.HrdRecentAttendanceDto, _app_common__rspack_import_2.HrdDashboardResponseDto),
    (0,_nestjs_swagger__rspack_import_1.ApiUnauthorizedResponse)({
        description: 'Invalid or expired access token',
        schema: {
            example: {
                message: 'Unauthorized',
                statusCode: 401
            }
        }
    }),
    (0,_nestjs_swagger__rspack_import_1.ApiForbiddenResponse)({
        description: 'Insufficient permissions',
        schema: {
            example: {
                message: 'Forbidden resource',
                error: 'Forbidden',
                statusCode: 403
            }
        }
    }),
    (0,_nestjs_swagger__rspack_import_1.ApiInternalServerErrorResponse)({
        description: 'Internal server error',
        schema: {
            example: {
                message: 'Internal server error',
                statusCode: 500
            }
        }
    }),
    (0,_nestjs_swagger__rspack_import_1.ApiServiceUnavailableResponse)({
        description: 'Dashboard microservice is unavailable',
        schema: {
            example: {
                message: 'Service unavailable',
                statusCode: 503
            }
        }
    }),
    (0,_nestjs_swagger__rspack_import_1.ApiGatewayTimeoutResponse)({
        description: 'Microservice request timeout',
        schema: {
            example: {
                message: 'Gateway timeout',
                statusCode: 504
            }
        }
    }),
    (0,_nestjs_common__rspack_import_0.Controller)('dashboard'),
    (0,_nestjs_common__rspack_import_0.UseGuards)(_auth_guards_jwt_auth_guard_js__rspack_import_3.JwtAuthGuard, _auth_guards_roles_guard_js__rspack_import_4.RolesGuard),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dashboard_proxy_service_js__rspack_import_7.DashboardProxyService === "undefined" ? Object : _dashboard_proxy_service_js__rspack_import_7.DashboardProxyService
    ])
], DashboardController);


},
"./apps/api-gateway/src/dashboard/dashboard.module.ts"(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  DashboardModule: () => (DashboardModule)
});
/* import */ var _nestjs_common__rspack_import_0 = __webpack_require__("@nestjs/common");
/* import */ var _auth_auth_module_js__rspack_import_1 = __webpack_require__("./apps/api-gateway/src/auth/auth.module.ts");
/* import */ var _attendance_attendance_module_js__rspack_import_2 = __webpack_require__("./apps/api-gateway/src/attendance/attendance.module.ts");
/* import */ var _dashboard_controller_js__rspack_import_3 = __webpack_require__("./apps/api-gateway/src/dashboard/dashboard.controller.ts");
/* import */ var _dashboard_proxy_service_js__rspack_import_4 = __webpack_require__("./apps/api-gateway/src/dashboard/dashboard.proxy.service.ts");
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





class DashboardModule {
}
DashboardModule = _ts_decorate([
    (0,_nestjs_common__rspack_import_0.Module)({
        imports: [
            _auth_auth_module_js__rspack_import_1.AuthModule,
            _attendance_attendance_module_js__rspack_import_2.AttendanceModule
        ],
        controllers: [
            _dashboard_controller_js__rspack_import_3.DashboardController
        ],
        providers: [
            _dashboard_proxy_service_js__rspack_import_4.DashboardProxyService
        ]
    })
], DashboardModule);


},
"./apps/api-gateway/src/dashboard/dashboard.proxy.service.ts"(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  DashboardProxyService: () => (DashboardProxyService)
});
/* import */ var _nestjs_common__rspack_import_0 = __webpack_require__("@nestjs/common");
/* import */ var _nestjs_microservices__rspack_import_1 = __webpack_require__("@nestjs/microservices");
/* import */ var rxjs__rspack_import_2 = __webpack_require__("rxjs");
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



class DashboardProxyService {
    async getEmployeeDashboard(userId) {
        return this.sendRequest('dashboard_employee', {
            userId
        });
    }
    async getHrdDashboard(userId) {
        return this.sendRequest('dashboard_hrd', {
            userId
        });
    }
    async sendRequest(command, payload, timeoutMs = 10000) {
        try {
            return await (0,rxjs__rspack_import_2.firstValueFrom)(this.attendanceClient.send({
                cmd: command
            }, payload).pipe((0,rxjs__rspack_import_2.timeout)(timeoutMs)));
        } catch (error) {
            this.handleRpcError(error);
        }
    }
    handleRpcError(error) {
        if (error instanceof rxjs__rspack_import_2.TimeoutError) {
            throw new _nestjs_common__rspack_import_0.HttpException('Dashboard service request timeout', _nestjs_common__rspack_import_0.HttpStatus.GATEWAY_TIMEOUT);
        }
        const rpcError = error;
        if (rpcError?.code === 'ECONNREFUSED' || rpcError?.code === 'ECONNRESET') {
            throw new _nestjs_common__rspack_import_0.HttpException('Attendance service is unavailable', _nestjs_common__rspack_import_0.HttpStatus.SERVICE_UNAVAILABLE);
        }
        if (typeof rpcError?.statusCode === 'number' && rpcError.statusCode >= 400 && rpcError.statusCode < 500) {
            throw new _nestjs_common__rspack_import_0.HttpException(rpcError.message || 'Dashboard request failed', rpcError.statusCode);
        }
        throw new _nestjs_common__rspack_import_0.HttpException('Internal server error', _nestjs_common__rspack_import_0.HttpStatus.INTERNAL_SERVER_ERROR);
    }
    constructor(attendanceClient){
        _define_property(this, "attendanceClient", void 0);
        this.attendanceClient = attendanceClient;
    }
}
DashboardProxyService = _ts_decorate([
    (0,_nestjs_common__rspack_import_0.Injectable)(),
    _ts_param(0, (0,_nestjs_common__rspack_import_0.Inject)('ATTENDANCE_SERVICE')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _nestjs_microservices__rspack_import_1.ClientProxy === "undefined" ? Object : _nestjs_microservices__rspack_import_1.ClientProxy
    ])
], DashboardProxyService);


},
"./apps/api-gateway/src/employee/employee.controller.ts"(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  EmployeeController: () => (EmployeeController)
});
/* import */ var _nestjs_common__rspack_import_0 = __webpack_require__("@nestjs/common");
/* import */ var _nestjs_swagger__rspack_import_1 = __webpack_require__("@nestjs/swagger");
/* import */ var _app_common__rspack_import_2 = __webpack_require__("./libs/common/src/index.ts");
/* import */ var _employee_proxy_service_js__rspack_import_3 = __webpack_require__("./apps/api-gateway/src/employee/employee.proxy.service.ts");
/* import */ var _auth_guards_jwt_auth_guard_js__rspack_import_4 = __webpack_require__("./apps/api-gateway/src/auth/guards/jwt-auth.guard.ts");
/* import */ var _auth_guards_roles_guard_js__rspack_import_5 = __webpack_require__("./apps/api-gateway/src/auth/guards/roles.guard.ts");
/* import */ var _auth_decorators_roles_decorator_js__rspack_import_6 = __webpack_require__("./apps/api-gateway/src/auth/decorators/roles.decorator.ts");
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







const employeeExample = {
    id: 1,
    userId: 2,
    employeeId: 'EMP001',
    email: 'budi@worktrack.test',
    fullName: 'Budi Santoso',
    department: 'IT',
    position: 'Software Engineer',
    phone: '081234567890',
    role: 'EMPLOYEE',
    isActive: true,
    createdAt: '2026-12-05T01:00:00.000Z',
    updatedAt: '2026-12-05T01:00:00.000Z'
};
class EmployeeController {
    create(dto) {
        return this.employeeService.create(dto);
    }
    findAll(query) {
        return this.employeeService.findAll(query);
    }
    findOne(id) {
        this.validateId(id);
        return this.employeeService.findOne(id);
    }
    update(id, dto) {
        this.validateId(id);
        return this.employeeService.update(id, dto);
    }
    deactivate(id) {
        this.validateId(id);
        return this.employeeService.deactivate(id);
    }
    validateId(id) {
        if (id <= 0 || !Number.isSafeInteger(id)) {
            throw new _nestjs_common__rspack_import_0.BadRequestException('Invalid employee ID');
        }
    }
    constructor(employeeService){
        _define_property(this, "employeeService", void 0);
        this.employeeService = employeeService;
    }
}
_ts_decorate([
    (0,_nestjs_common__rspack_import_0.Post)(),
    (0,_nestjs_swagger__rspack_import_1.ApiOperation)({
        summary: 'Create employee',
        description: 'Create a new employee account and profile.'
    }),
    (0,_nestjs_swagger__rspack_import_1.ApiBody)({
        type: _app_common__rspack_import_2.CreateEmployeeDto
    }),
    (0,_nestjs_swagger__rspack_import_1.ApiCreatedResponse)({
        description: 'Employee created successfully',
        schema: {
            allOf: [
                {
                    $ref: (0,_nestjs_swagger__rspack_import_1.getSchemaPath)(_app_common__rspack_import_2.CreateEmployeeResponseDto)
                }
            ],
            example: {
                message: 'Employee created successfully',
                data: {
                    ...employeeExample,
                    id: 5,
                    userId: 6,
                    employeeId: 'EMP005',
                    email: 'rudi@worktrack.test',
                    fullName: 'Rudi Hartono',
                    position: 'Backend Developer'
                }
            }
        }
    }),
    _ts_param(0, (0,_nestjs_common__rspack_import_0.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _app_common__rspack_import_2.CreateEmployeeDto === "undefined" ? Object : _app_common__rspack_import_2.CreateEmployeeDto
    ]),
    _ts_metadata("design:returntype", void 0)
], EmployeeController.prototype, "create", null);
_ts_decorate([
    (0,_nestjs_common__rspack_import_0.Get)(),
    (0,_nestjs_swagger__rspack_import_1.ApiOperation)({
        summary: 'Get all employees',
        description: 'Retrieve employees with pagination, search, and filtering.'
    }),
    (0,_nestjs_swagger__rspack_import_1.ApiOkResponse)({
        description: 'Employees retrieved successfully',
        schema: {
            allOf: [
                {
                    $ref: (0,_nestjs_swagger__rspack_import_1.getSchemaPath)(_app_common__rspack_import_2.EmployeeListResponseDto)
                }
            ],
            example: {
                data: [
                    employeeExample
                ],
                meta: {
                    page: 1,
                    limit: 10,
                    total: 1,
                    totalPages: 1
                }
            }
        }
    }),
    _ts_param(0, (0,_nestjs_common__rspack_import_0.Query)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _app_common__rspack_import_2.QueryEmployeeDto === "undefined" ? Object : _app_common__rspack_import_2.QueryEmployeeDto
    ]),
    _ts_metadata("design:returntype", void 0)
], EmployeeController.prototype, "findAll", null);
_ts_decorate([
    (0,_nestjs_common__rspack_import_0.Get)(':id'),
    (0,_nestjs_swagger__rspack_import_1.ApiOperation)({
        summary: 'Get employee detail',
        description: 'Retrieve employee information by primary key.'
    }),
    (0,_nestjs_swagger__rspack_import_1.ApiParam)({
        name: 'id',
        description: 'Employee primary key, not NIK',
        example: 1,
        type: Number
    }),
    (0,_nestjs_swagger__rspack_import_1.ApiOkResponse)({
        description: 'Employee retrieved successfully',
        schema: {
            allOf: [
                {
                    $ref: (0,_nestjs_swagger__rspack_import_1.getSchemaPath)(_app_common__rspack_import_2.EmployeeDetailResponseDto)
                }
            ],
            example: {
                data: employeeExample
            }
        }
    }),
    _ts_param(0, (0,_nestjs_common__rspack_import_0.Param)('id', _nestjs_common__rspack_import_0.ParseIntPipe)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Number
    ]),
    _ts_metadata("design:returntype", void 0)
], EmployeeController.prototype, "findOne", null);
_ts_decorate([
    (0,_nestjs_common__rspack_import_0.Patch)(':id'),
    (0,_nestjs_swagger__rspack_import_1.ApiOperation)({
        summary: 'Update employee',
        description: 'Update employee profile, email, password, or account status.'
    }),
    (0,_nestjs_swagger__rspack_import_1.ApiParam)({
        name: 'id',
        description: 'Employee primary key',
        example: 1,
        type: Number
    }),
    (0,_nestjs_swagger__rspack_import_1.ApiBody)({
        type: _app_common__rspack_import_2.UpdateEmployeeDto
    }),
    (0,_nestjs_swagger__rspack_import_1.ApiOkResponse)({
        description: 'Employee updated successfully',
        schema: {
            allOf: [
                {
                    $ref: (0,_nestjs_swagger__rspack_import_1.getSchemaPath)(_app_common__rspack_import_2.UpdateEmployeeResponseDto)
                }
            ],
            example: {
                message: 'Employee updated successfully',
                data: {
                    ...employeeExample,
                    position: 'Senior Software Engineer'
                }
            }
        }
    }),
    _ts_param(0, (0,_nestjs_common__rspack_import_0.Param)('id', _nestjs_common__rspack_import_0.ParseIntPipe)),
    _ts_param(1, (0,_nestjs_common__rspack_import_0.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Number,
        typeof _app_common__rspack_import_2.UpdateEmployeeDto === "undefined" ? Object : _app_common__rspack_import_2.UpdateEmployeeDto
    ]),
    _ts_metadata("design:returntype", void 0)
], EmployeeController.prototype, "update", null);
_ts_decorate([
    (0,_nestjs_common__rspack_import_0.Delete)(':id'),
    (0,_nestjs_swagger__rspack_import_1.ApiOperation)({
        summary: 'Deactivate employee',
        description: 'Deactivate employee account without permanently deleting employee and attendance records.'
    }),
    (0,_nestjs_swagger__rspack_import_1.ApiParam)({
        name: 'id',
        description: 'Employee primary key',
        example: 1,
        type: Number
    }),
    (0,_nestjs_swagger__rspack_import_1.ApiOkResponse)({
        description: 'Employee deactivated successfully',
        schema: {
            allOf: [
                {
                    $ref: (0,_nestjs_swagger__rspack_import_1.getSchemaPath)(_app_common__rspack_import_2.DeactivateEmployeeResponseDto)
                }
            ],
            example: {
                message: 'Employee deactivated successfully',
                data: {
                    ...employeeExample,
                    isActive: false
                }
            }
        }
    }),
    _ts_param(0, (0,_nestjs_common__rspack_import_0.Param)('id', _nestjs_common__rspack_import_0.ParseIntPipe)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Number
    ]),
    _ts_metadata("design:returntype", void 0)
], EmployeeController.prototype, "deactivate", null);
EmployeeController = _ts_decorate([
    (0,_nestjs_swagger__rspack_import_1.ApiTags)('Employees'),
    (0,_nestjs_swagger__rspack_import_1.ApiBearerAuth)(),
    (0,_nestjs_swagger__rspack_import_1.ApiExtraModels)(_app_common__rspack_import_2.EmployeeResponseDto, _app_common__rspack_import_2.EmployeeDetailResponseDto, _app_common__rspack_import_2.CreateEmployeeResponseDto, _app_common__rspack_import_2.EmployeeListResponseDto, _app_common__rspack_import_2.UpdateEmployeeResponseDto, _app_common__rspack_import_2.DeactivateEmployeeResponseDto, _app_common__rspack_import_2.PaginationMetaDto),
    (0,_nestjs_swagger__rspack_import_1.ApiUnauthorizedResponse)({
        description: 'Invalid or expired access token',
        schema: {
            example: {
                message: 'Unauthorized',
                statusCode: 401
            }
        }
    }),
    (0,_nestjs_swagger__rspack_import_1.ApiForbiddenResponse)({
        description: 'HRD account is required',
        schema: {
            example: {
                message: 'You do not have permission to access this resource',
                error: 'Forbidden',
                statusCode: 403
            }
        }
    }),
    (0,_nestjs_common__rspack_import_0.Controller)('employees'),
    (0,_nestjs_common__rspack_import_0.UseGuards)(_auth_guards_jwt_auth_guard_js__rspack_import_4.JwtAuthGuard, _auth_guards_roles_guard_js__rspack_import_5.RolesGuard),
    (0,_auth_decorators_roles_decorator_js__rspack_import_6.Roles)(_app_common__rspack_import_2.UserRole.HRD),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _employee_proxy_service_js__rspack_import_3.EmployeeProxyService === "undefined" ? Object : _employee_proxy_service_js__rspack_import_3.EmployeeProxyService
    ])
], EmployeeController);


},
"./apps/api-gateway/src/employee/employee.module.ts"(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  EmployeeModule: () => (EmployeeModule)
});
/* import */ var _nestjs_common__rspack_import_0 = __webpack_require__("@nestjs/common");
/* import */ var _nestjs_microservices__rspack_import_1 = __webpack_require__("@nestjs/microservices");
/* import */ var _nestjs_config__rspack_import_2 = __webpack_require__("@nestjs/config");
/* import */ var _auth_auth_module_js__rspack_import_3 = __webpack_require__("./apps/api-gateway/src/auth/auth.module.ts");
/* import */ var _employee_controller_js__rspack_import_4 = __webpack_require__("./apps/api-gateway/src/employee/employee.controller.ts");
/* import */ var _employee_proxy_service_js__rspack_import_5 = __webpack_require__("./apps/api-gateway/src/employee/employee.proxy.service.ts");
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






class EmployeeModule {
}
EmployeeModule = _ts_decorate([
    (0,_nestjs_common__rspack_import_0.Module)({
        imports: [
            _auth_auth_module_js__rspack_import_3.AuthModule,
            _nestjs_microservices__rspack_import_1.ClientsModule.registerAsync([
                {
                    name: 'EMPLOYEE_SERVICE',
                    imports: [
                        _nestjs_config__rspack_import_2.ConfigModule
                    ],
                    inject: [
                        _nestjs_config__rspack_import_2.ConfigService
                    ],
                    useFactory: (config)=>({
                            transport: _nestjs_microservices__rspack_import_1.Transport.TCP,
                            options: {
                                host: config.get('EMPLOYEE_SERVICE_HOST', '127.0.0.1'),
                                port: Number(config.get('EMPLOYEE_SERVICE_PORT', 3002))
                            }
                        })
                }
            ])
        ],
        controllers: [
            _employee_controller_js__rspack_import_4.EmployeeController
        ],
        providers: [
            _employee_proxy_service_js__rspack_import_5.EmployeeProxyService
        ],
        exports: [
            _employee_proxy_service_js__rspack_import_5.EmployeeProxyService,
            _nestjs_microservices__rspack_import_1.ClientsModule
        ]
    })
], EmployeeModule);


},
"./apps/api-gateway/src/employee/employee.proxy.service.ts"(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  EmployeeProxyService: () => (EmployeeProxyService)
});
/* import */ var _nestjs_common__rspack_import_0 = __webpack_require__("@nestjs/common");
/* import */ var _nestjs_microservices__rspack_import_1 = __webpack_require__("@nestjs/microservices");
/* import */ var rxjs__rspack_import_2 = __webpack_require__("rxjs");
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



class EmployeeProxyService {
    async create(dto) {
        return this.sendRequest('employee_create', dto);
    }
    async findAll(query) {
        return this.sendRequest('employee_find_all', query);
    }
    async findOne(id) {
        return this.sendRequest('employee_find_one', {
            id
        });
    }
    async update(id, dto) {
        return this.sendRequest('employee_update', {
            id,
            dto
        });
    }
    async deactivate(id) {
        return this.sendRequest('employee_deactivate', {
            id
        });
    }
    async sendRequest(command, payload) {
        try {
            return await (0,rxjs__rspack_import_2.firstValueFrom)(this.employeeClient.send({
                cmd: command
            }, payload).pipe((0,rxjs__rspack_import_2.timeout)(5000)));
        } catch (error) {
            this.handleRpcError(error);
        }
    }
    handleRpcError(error) {
        if (error instanceof rxjs__rspack_import_2.TimeoutError) {
            throw new _nestjs_common__rspack_import_0.GatewayTimeoutException('Employee Service request timed out');
        }
        const rpcError = error;
        if (rpcError?.code === 'ECONNREFUSED' || rpcError?.code === 'ECONNRESET') {
            throw new _nestjs_common__rspack_import_0.ServiceUnavailableException('Employee Service is unavailable');
        }
        const statusCode = rpcError?.statusCode;
        if (typeof statusCode === 'number' && statusCode >= 400 && statusCode < 500) {
            throw new _nestjs_common__rspack_import_0.HttpException(rpcError?.message ?? 'Request failed', statusCode);
        }
        throw new _nestjs_common__rspack_import_0.InternalServerErrorException('Internal server error');
    }
    constructor(employeeClient){
        _define_property(this, "employeeClient", void 0);
        this.employeeClient = employeeClient;
    }
}
EmployeeProxyService = _ts_decorate([
    (0,_nestjs_common__rspack_import_0.Injectable)(),
    _ts_param(0, (0,_nestjs_common__rspack_import_0.Inject)('EMPLOYEE_SERVICE')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _nestjs_microservices__rspack_import_1.ClientProxy === "undefined" ? Object : _nestjs_microservices__rspack_import_1.ClientProxy
    ])
], EmployeeProxyService);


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
/* import */ var _nestjs_core__rspack_import_0 = __webpack_require__("@nestjs/core");
/* import */ var _nestjs_common__rspack_import_1 = __webpack_require__("@nestjs/common");
/* import */ var _nestjs_config__rspack_import_2 = __webpack_require__("@nestjs/config");
/* import */ var _app_module_js__rspack_import_3 = __webpack_require__("./apps/api-gateway/src/app.module.ts");
/* import */ var _nestjs_swagger__rspack_import_4 = __webpack_require__("@nestjs/swagger");





async function bootstrap() {
    const app = await _nestjs_core__rspack_import_0.NestFactory.create(_app_module_js__rspack_import_3.AppModule);
    const configService = app.get(_nestjs_config__rspack_import_2.ConfigService);
    app.setGlobalPrefix('api');
    app.enableCors({
        origin: configService.get('FRONTEND_URL', 'http://localhost:5173')
    });
    app.useGlobalPipes(new _nestjs_common__rspack_import_1.ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true
    }));
    const port = configService.get('API_GATEWAY_PORT', 3000);
    const swaggerConfig = new _nestjs_swagger__rspack_import_4.DocumentBuilder().setTitle('Absensi WFH API').setDescription('WFH Attendance & Employee Monitoring System API Documentation').setVersion('1.0.0').addBearerAuth().addTag('Authentication').addTag('Employees').addTag('Attendance').addTag('Dashboard').addTag('Health Check').build();
    const document = _nestjs_swagger__rspack_import_4.SwaggerModule.createDocument(app, swaggerConfig);
    _nestjs_swagger__rspack_import_4.SwaggerModule.setup('api/docs', app, document, {
        swaggerOptions: {
            persistAuthorization: true,
            docExpansion: 'none',
            filter: true,
            displayRequestDuration: true
        }
    });
    await app.listen(Number(port));
    console.log(`API Gateway running at http://localhost:${port}/api`);
}
bootstrap();

})();


//# sourceMappingURL=main.js.map