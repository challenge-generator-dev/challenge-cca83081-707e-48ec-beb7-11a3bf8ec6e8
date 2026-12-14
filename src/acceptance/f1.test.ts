import { ProductValidationError } from '../domain/errors/product-errors';
import { ProductInputValidator } from '../domain/services/product-input-validator';

describe('ProductInputValidator', () => {
  const validator = new ProductInputValidator();

  function captureValidationError(action: () => unknown): ProductValidationError {
    try {
      action();
    } catch (error) {
      expect(error).toBeInstanceOf(ProductValidationError);
      return error as ProductValidationError;
    }

    throw new Error('Se esperaba un ProductValidationError.');
  }

  it('validCreateIsNormalized', () => {
    const result = validator.validateCreate({
      name: '  Teclado mecánico  ',
      description: '  Teclado para desarrollo  ',
      price: 25.5,
      stock: 4,
      category: '  Periféricos  ',
    });

    expect(result).toEqual({
      name: 'Teclado mecánico',
      description: 'Teclado para desarrollo',
      price: 25.5,
      stock: 4,
      category: 'Periféricos',
    });
  });

  it('invalidCreateReportsFields', () => {
    const error = captureValidationError(() =>
      validator.validateCreate({
        price: -10,
        stock: 1.5,
      }),
    );

    const fields = error.details.map((detail) => detail.field);

    expect(fields).toEqual(
      expect.arrayContaining(['name', 'price', 'stock']),
    );
  });

  it('partialUpdateIsValid', () => {
    const result = validator.validateUpdate({ price: 30 });

    expect(result).toEqual({ price: 30 });
  });

  it('emptyUpdateIsRejected', () => {
    const error = captureValidationError(() =>
      validator.validateUpdate({}),
    );

    const messages = error.details
      .map((detail) => detail.message)
      .join(' ');

    expect(messages).toMatch(/al menos un campo modificable/i);
  });
});