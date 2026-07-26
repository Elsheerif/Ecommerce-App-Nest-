import {
  registerDecorator,
  ValidationArguments,
  ValidationOptions,
  ValidatorConstraint,
  ValidatorConstraintInterface,
} from 'class-validator';

@ValidatorConstraint({ name: 'Match', async: false })
export class MatchConstraint implements ValidatorConstraintInterface {
  validate(value: unknown, args: ValidationArguments) {
    const [propertyToMatch] = args.constraints as string[];
    const relatedValue = (args.object as Record<string, unknown>)[
      propertyToMatch
    ];

    return value === relatedValue;
  }

  defaultMessage(args: ValidationArguments) {
    const [propertyToMatch] = args.constraints as string[];

    return `${args.property} must match ${propertyToMatch}`;
  }
}

export function Match(
  propertyToMatch: string,
  validationOptions?: ValidationOptions,
) {
  return function (object: object, propertyName: string) {
    registerDecorator({
      target: object.constructor,
      propertyName,
      options: validationOptions,
      constraints: [propertyToMatch],
      validator: MatchConstraint,
    });
  };
}
