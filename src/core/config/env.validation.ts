import { plainToInstance } from "class-transformer";
import { IsNumber, IsString,IsInt,Max,Min, validateSync } from "class-validator";

 class EnvVariables {
    @IsInt()
    @Min(0)
    @Max(76585)
    PORT: number;

    @IsString()
    DB_HOST : string;

    @IsNumber()
    @Min(0)
    @Max(468664)
    DB_PORT: number;

    @IsString()
    DB_USER : string;

    @IsString()
    DB_PASS: string

    @IsString()
    DB_NAME:string
 }

 export function validate(config:Record<string, unknown>){
    const validateConfig = plainToInstance(EnvVariables,config, {
        enableImplicitConversion: true
    });

    const errors = validateSync(validateConfig, {
        skipMissingProperties: false,
    });

    if (errors.length > 0) {
        throw new Error(errors.toString());
    }
    return validateConfig;
 }