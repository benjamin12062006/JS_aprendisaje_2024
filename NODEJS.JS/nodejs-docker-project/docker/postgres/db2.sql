-- =============================================
-- Script de Compras y Ventas de Ejemplo
-- Sistema de Gestión de Farmacia
-- Base de Datos: PruebaDB (SQL Server)
-- =============================================

USE PruebaDB;
GO

-- =============================================
-- 1. VERIFICAR QUE EXISTAN PRODUCTOS
-- =============================================
IF (SELECT COUNT(*) FROM [dbo].[Productos]) < 5
BEGIN
    PRINT 'ERROR: No hay suficientes productos en la base de datos.';
    PRINT 'Ejecute primero el script de creación de productos.';
    RETURN;
END

-- =============================================
-- 2. INSERTAR COMPRAS DE EJEMPLO
-- =============================================
PRINT 'Insertando compras de ejemplo...';

-- Compra 1 - Primer proveedor disponible
DECLARE @IdProveedor1 INT = (SELECT TOP 1 IdProveedor FROM [dbo].[Proveedores] WHERE Activo = 1 ORDER BY IdProveedor);

INSERT INTO [dbo].[Compras] (FechaCompra, IdProveedor, NumeroFactura, Observaciones, Procesada)
VALUES ('2024-01-15', @IdProveedor1, 'COMP-2024-001', 'Pedido mensual de medicamentos básicos', 1);

DECLARE @IdCompra1 INT = SCOPE_IDENTITY();

-- Insertar detalles usando los primeros 3 productos disponibles
INSERT INTO [dbo].[DetallesCompra] (IdCompra, IdProducto, Cantidad, PrecioUnitarioCompra)
SELECT
    @IdCompra1,
    IdProducto,
    CASE
        WHEN ROW_NUMBER() OVER (ORDER BY IdProducto) = 1 THEN 50
        WHEN ROW_NUMBER() OVER (ORDER BY IdProducto) = 2 THEN 30
        ELSE 25
    END as Cantidad,
    CostoCompra as PrecioUnitarioCompra
FROM (
    SELECT TOP 3 IdProducto, CostoCompra
    FROM [dbo].[Productos]
    WHERE Activo = 1
    ORDER BY IdProducto
) productos;

-- Compra 2 - Segundo proveedor disponible
DECLARE @IdProveedor2 INT = (SELECT IdProveedor FROM [dbo].[Proveedores] WHERE Activo = 1 AND IdProveedor > @IdProveedor1 ORDER BY IdProveedor OFFSET 0 ROWS FETCH NEXT 1 ROWS ONLY);

IF @IdProveedor2 IS NULL
    SET @IdProveedor2 = @IdProveedor1; -- Si solo hay un proveedor, usar el mismo

INSERT INTO [dbo].[Compras] (FechaCompra, IdProveedor, NumeroFactura, Observaciones, Procesada)
VALUES ('2024-01-20', @IdProveedor2, 'COMP-2024-002', 'Reposición de inventario', 1);

DECLARE @IdCompra2 INT = SCOPE_IDENTITY();

-- Insertar detalles usando los siguientes productos disponibles
INSERT INTO [dbo].[DetallesCompra] (IdCompra, IdProducto, Cantidad, PrecioUnitarioCompra)
SELECT
    @IdCompra2,
    IdProducto,
    CASE
        WHEN ROW_NUMBER() OVER (ORDER BY IdProducto) = 1 THEN 40
        WHEN ROW_NUMBER() OVER (ORDER BY IdProducto) = 2 THEN 35
        ELSE 20
    END as Cantidad,
    CostoCompra as PrecioUnitarioCompra
FROM (
    SELECT IdProducto, CostoCompra
    FROM [dbo].[Productos]
    WHERE Activo = 1
    ORDER BY IdProducto
    OFFSET 3 ROWS FETCH NEXT 3 ROWS ONLY
) productos;

-- Compra 3 - Tercer proveedor o reutilizar existente
DECLARE @IdProveedor3 INT = (SELECT IdProveedor FROM [dbo].[Proveedores] WHERE Activo = 1 AND IdProveedor > @IdProveedor2 ORDER BY IdProveedor OFFSET 0 ROWS FETCH NEXT 1 ROWS ONLY);

IF @IdProveedor3 IS NULL
    SET @IdProveedor3 = @IdProveedor1; -- Si no hay tercer proveedor, usar el primero

INSERT INTO [dbo].[Compras] (FechaCompra, IdProveedor, NumeroFactura, Observaciones, Procesada)
VALUES ('2024-01-25', @IdProveedor3, 'COMP-2024-003', 'Compra de productos especializados', 1);

DECLARE @IdCompra3 INT = SCOPE_IDENTITY();

-- Insertar detalles usando productos restantes
INSERT INTO [dbo].[DetallesCompra] (IdCompra, IdProducto, Cantidad, PrecioUnitarioCompra)
SELECT
    @IdCompra3,
    IdProducto,
    CASE
        WHEN ROW_NUMBER() OVER (ORDER BY IdProducto) = 1 THEN 60
        WHEN ROW_NUMBER() OVER (ORDER BY IdProducto) = 2 THEN 45
        ELSE 30
    END as Cantidad,
    CostoCompra as PrecioUnitarioCompra
FROM (
    SELECT TOP 3 IdProducto, CostoCompra
    FROM [dbo].[Productos]
    WHERE Activo = 1
    ORDER BY IdProducto DESC -- Tomar los últimos productos
) productos;

PRINT 'Compras insertadas exitosamente.';

-- =============================================
-- 3. INSERTAR VENTAS DE EJEMPLO
-- =============================================
PRINT 'Insertando ventas de ejemplo...';

-- Venta 1
INSERT INTO [dbo].[Ventas] (FechaVenta, NombreCliente, TelefonoCliente, NumeroFactura, Observaciones, Procesada)
VALUES ('2024-01-28', 'María González López', '55-1234-5678', 'VT-001', 'Medicamentos para gripe', 1);

DECLARE @IdVenta1 INT = SCOPE_IDENTITY();

-- Insertar detalles de venta usando productos con stock disponible
INSERT INTO [dbo].[DetallesVenta] (IdVenta, IdProducto, Cantidad, PrecioUnitarioVenta)
SELECT TOP 2
    @IdVenta1,
    IdProducto,
    CASE
        WHEN ROW_NUMBER() OVER (ORDER BY IdProducto) = 1 THEN 2
        ELSE 1
    END as Cantidad,
    PrecioVenta as PrecioUnitarioVenta
FROM [dbo].[Productos]
WHERE Activo = 1 AND Stock > 5
ORDER BY IdProducto;

-- Venta 2
INSERT INTO [dbo].[Ventas] (FechaVenta, NombreCliente, TelefonoCliente, NumeroFactura, Observaciones, Procesada)
VALUES ('2024-01-29', 'Carlos Mendoza Ruiz', '55-2345-6789', 'VT-002', 'Tratamiento crónico', 1);

DECLARE @IdVenta2 INT = SCOPE_IDENTITY();

INSERT INTO [dbo].[DetallesVenta] (IdVenta, IdProducto, Cantidad, PrecioUnitarioVenta)
SELECT
    @IdVenta2,
    IdProducto,
    1 as Cantidad,
    PrecioVenta as PrecioUnitarioVenta
FROM [dbo].[Productos]
WHERE Activo = 1 AND Stock > 3
ORDER BY IdProducto
OFFSET 2 ROWS FETCH NEXT 3 ROWS ONLY;

-- Venta 3
INSERT INTO [dbo].[Ventas] (FechaVenta, NombreCliente, TelefonoCliente, NumeroFactura, Observaciones, Procesada)
VALUES ('2024-01-30', 'Ana Patricia Jiménez', '55-3456-7890', 'VT-003', 'Medicamentos varios', 1);

DECLARE @IdVenta3 INT = SCOPE_IDENTITY();

INSERT INTO [dbo].[DetallesVenta] (IdVenta, IdProducto, Cantidad, PrecioUnitarioVenta)
SELECT
    @IdVenta3,
    IdProducto,
    CASE
        WHEN ROW_NUMBER() OVER (ORDER BY PrecioVenta DESC) = 1 THEN 1
        ELSE 2
    END as Cantidad,
    PrecioVenta as PrecioUnitarioVenta
FROM [dbo].[Productos]
WHERE Activo = 1 AND Stock > 5
ORDER BY PrecioVenta DESC
OFFSET 0 ROWS FETCH NEXT 2 ROWS ONLY;

-- Venta 4
INSERT INTO [dbo].[Ventas] (FechaVenta, NombreCliente, TelefonoCliente, NumeroFactura, Observaciones, Procesada)
VALUES ('2024-02-01', 'Roberto Silva Castro', '55-4567-8901', 'VT-004', 'Compra familiar', 1);

DECLARE @IdVenta4 INT = SCOPE_IDENTITY();

INSERT INTO [dbo].[DetallesVenta] (IdVenta, IdProducto, Cantidad, PrecioUnitarioVenta)
SELECT
    @IdVenta4,
    IdProducto,
    CASE
        WHEN Stock > 10 THEN 3
        WHEN Stock > 5 THEN 2
        ELSE 1
    END as Cantidad,
    PrecioVenta as PrecioUnitarioVenta
FROM [dbo].[Productos]
WHERE Activo = 1 AND Stock > 2
ORDER BY NEWID()
OFFSET 0 ROWS FETCH NEXT 3 ROWS ONLY;

-- Venta 5
INSERT INTO [dbo].[Ventas] (FechaVenta, NombreCliente, TelefonoCliente, NumeroFactura, Observaciones, Procesada)
VALUES ('2024-02-02', 'Laura Fernández Mora', '55-5678-9012', 'VT-005', 'Productos de higiene', 1);

DECLARE @IdVenta5 INT = SCOPE_IDENTITY();

INSERT INTO [dbo].[DetallesVenta] (IdVenta, IdProducto, Cantidad, PrecioUnitarioVenta)
SELECT
    @IdVenta5,
    IdProducto,
    1 as Cantidad,
    PrecioVenta as PrecioUnitarioVenta
FROM [dbo].[Productos]
WHERE Activo = 1 AND Stock > 1
ORDER BY CostoCompra
OFFSET 0 ROWS FETCH NEXT 4 ROWS ONLY;

PRINT 'Ventas insertadas exitosamente.';

-- =============================================
-- 4. ACTUALIZAR STOCK DESPUÉS DE VENTAS
-- =============================================
PRINT 'Actualizando stock después de ventas...';

-- Actualizar stock basado en las ventas procesadas
UPDATE p SET Stock = Stock - ISNULL(vendido.TotalVendido, 0)
FROM [dbo].[Productos] p
LEFT JOIN (
    SELECT
        dv.IdProducto,
        SUM(dv.Cantidad) as TotalVendido
    FROM [dbo].[DetallesVenta] dv
    INNER JOIN [dbo].[Ventas] v ON dv.IdVenta = v.IdVenta
    WHERE v.Procesada = 1
    GROUP BY dv.IdProducto
) vendido ON p.IdProducto = vendido.IdProducto
WHERE p.Stock > 0; -- Solo actualizar productos con stock positivo

PRINT 'Stock actualizado exitosamente.';

-- =============================================
-- 5. VERIFICACIÓN Y RESUMEN
-- =============================================
PRINT '';
PRINT '=============================================';
PRINT 'RESUMEN DE DATOS INSERTADOS';
PRINT '=============================================';

SELECT 'Compras' as Tabla, COUNT(*) as Registros FROM [dbo].[Compras]
UNION ALL
SELECT 'Detalles Compra', COUNT(*) FROM [dbo].[DetallesCompra]
UNION ALL
SELECT 'Ventas', COUNT(*) FROM [dbo].[Ventas]
UNION ALL
SELECT 'Detalles Venta', COUNT(*) FROM [dbo].[DetallesVenta];

PRINT '';
PRINT 'PRODUCTOS CON BAJO STOCK DESPUÉS DE VENTAS:';
SELECT TOP 5
    NombreProducto,
    Stock,
    StockMinimo,
    PrecioVenta,
    CASE WHEN Stock <= StockMinimo THEN 'CRÍTICO' ELSE 'NORMAL' END as Estado
FROM [dbo].[Productos]
WHERE Activo = 1
ORDER BY
    CASE WHEN Stock <= StockMinimo THEN 1 ELSE 2 END,
    Stock ASC;

PRINT '';
PRINT 'RESUMEN FINANCIERO:';
SELECT
    'Total Compras' as Concepto,
    FORMAT(SUM(dc.Subtotal), 'C', 'es-MX') as Monto,
    COUNT(DISTINCT c.IdCompra) as 'Cantidad Compras'
FROM [dbo].[DetallesCompra] dc
INNER JOIN [dbo].[Compras] c ON dc.IdCompra = c.IdCompra
WHERE c.Procesada = 1
UNION ALL
SELECT
    'Total Ventas',
    FORMAT(SUM(dv.Subtotal), 'C', 'es-MX'),
    COUNT(DISTINCT v.IdVenta)
FROM [dbo].[DetallesVenta] dv
INNER JOIN [dbo].[Ventas] v ON dv.IdVenta = v.IdVenta
WHERE v.Procesada = 1;

PRINT '';
PRINT '=============================================';
PRINT 'DATOS DE COMPRAS Y VENTAS INSERTADOS EXITOSAMENTE';
PRINT '=============================================';
PRINT 'El sistema ahora tiene transacciones de ejemplo para probar:';
PRINT '✓ Módulo de Compras con datos reales';
PRINT '✓ Módulo de Ventas con clientes y transacciones';
PRINT '✓ Stock actualizado automáticamente';
PRINT '✓ Reportes con datos para mostrar';
PRINT '=============================================';
GO
