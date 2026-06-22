const { det, multiply, inverse } = require('../matrix');

describe('Matrix Calculator - Unit Tests', () => {
    describe('det', () => {
        test('вычисляет определитель 2x2', () => {
            expect(det([[1, 2], [3, 4]])).toBe(-2);
        });

        test('вычисляет определитель 3x3', () => {
            expect(det([[6, 1, 1], [4, -2, 5], [2, 8, 7]])).toBe(-306);
        });

        test('определитель единичной матрицы равен 1', () => {
            expect(det([[1, 0], [0, 1]])).toBe(1);
        });

        test('определитель вырожденной матрицы равен 0', () => {
            expect(det([[1, 2], [2, 4]])).toBe(0);
        });

        test('бросает ошибку для неквадратной матрицы', () => {
            expect(() => det([[1, 2, 3], [4, 5, 6]])).toThrow();
        });
    });

    describe('multiply', () => {
        test('умножает две матрицы 2x2', () => {
            expect(multiply([[1, 2], [3, 4]], [[5, 6], [7, 8]]))
                .toEqual([[19, 22], [43, 50]]);
        });

        test('умножает матрицу на единичную', () => {
            const a = [[1, 2], [3, 4]];
            expect(multiply(a, [[1, 0], [0, 1]])).toEqual(a);
        });

        test('умножает прямоугольные матрицы', () => {
            expect(multiply(
                [[1, 2, 3], [4, 5, 6]],
                [[7, 8], [9, 10], [11, 12]]
            )).toEqual([[58, 64], [139, 154]]);
        });

        test('бросает ошибку при несовместимых размерностях', () => {
            expect(() => multiply([[1, 2]], [[1, 2], [3, 4], [5, 6]])).toThrow();
        });
    });

    describe('inverse', () => {
        test('находит обратную матрицу 2x2', () => {
            const result = inverse([[4, 7], [2, 6]]);
            expect(result[0][0]).toBeCloseTo(0.6);
            expect(result[0][1]).toBeCloseTo(-0.7);
            expect(result[1][0]).toBeCloseTo(-0.2);
            expect(result[1][1]).toBeCloseTo(0.4);
        });

        test('умножение матрицы на обратную дает единичную', () => {
            const matrix = [[1, 2], [3, 4]];
            const inv = inverse(matrix);
            const result = multiply(matrix, inv);
            expect(result[0][0]).toBeCloseTo(1);
            expect(result[0][1]).toBeCloseTo(0);
            expect(result[1][0]).toBeCloseTo(0);
            expect(result[1][1]).toBeCloseTo(1);
        });

        test('бросает ошибку для вырожденной матрицы', () => {
            expect(() => inverse([[1, 2], [2, 4]])).toThrow();
        });

        test('бросает ошибку для неквадратной матрицы', () => {
            expect(() => inverse([[1, 2, 3], [4, 5, 6]])).toThrow();
        });
    });
});
