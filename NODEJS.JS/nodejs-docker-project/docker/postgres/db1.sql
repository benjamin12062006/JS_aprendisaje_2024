
-- =============================================
-- 1. Tabla Proveedores
-- =============================================
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[Proveedores]') AND type in (N'U'))
BEGIN
    CREATE TABLE [dbo].[Proveedores] (
        [IdProveedor] INT IDENTITY(1,1) NOT NULL,
        [NombreProveedor] NVARCHAR(100) NOT NULL,
        [Direccion] NVARCHAR(200) NULL,
        [Telefono] NVARCHAR(20) NULL,
        [Email] NVARCHAR(100) NULL,
        [FechaRegistro] DATETIME2 NOT NULL DEFAULT GETDATE(),
        [Activo] BIT NOT NULL DEFAULT 1,

        CONSTRAINT [PK_Proveedores] PRIMARY KEY CLUSTERED ([IdProveedor] ASC)
    );

    PRINT 'Tabla Proveedores creada exitosamente';
END
ELSE
    PRINT 'Tabla Proveedores ya existe';
GO

-- =============================================
-- 2. Tabla Productos
-- =============================================
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[Productos]') AND type in (N'U'))
BEGIN
    CREATE TABLE [dbo].[Productos] (
        [IdProducto] INT IDENTITY(1,1) NOT NULL,
        [NombreProducto] NVARCHAR(100) NOT NULL,
        [Descripcion] NVARCHAR(500) NULL,
        [IdProveedor] INT NOT NULL,
        [CostoCompra] DECIMAL(18,2) NOT NULL,
        [PorcentajeGanancia] DECIMAL(5,4) NOT NULL DEFAULT 0.30,
        [PrecioVenta] AS ([CostoCompra] * (1 + [PorcentajeGanancia])) PERSISTED,
        [Stock] INT NOT NULL DEFAULT 0,
        [StockMinimo] INT NOT NULL DEFAULT 5,
        [CodigoBarras] NVARCHAR(50) NULL,
        [Laboratorio] NVARCHAR(50) NULL,
        [FechaRegistro] DATETIME2 NOT NULL DEFAULT GETDATE(),
        [Activo] BIT NOT NULL DEFAULT 1,

        CONSTRAINT [PK_Productos] PRIMARY KEY CLUSTERED ([IdProducto] ASC),
        CONSTRAINT [FK_Productos_Proveedores] FOREIGN KEY ([IdProveedor])
            REFERENCES [dbo].[Proveedores] ([IdProveedor]) ON DELETE NO ACTION
    );

    -- Índices para optimización
    CREATE INDEX [IX_Productos_Proveedor] ON [dbo].[Productos] ([IdProveedor]);
    CREATE INDEX [IX_Productos_Nombre] ON [dbo].[Productos] ([NombreProducto]);
    CREATE INDEX [IX_Productos_CodigoBarras] ON [dbo].[Productos] ([CodigoBarras]);

    PRINT 'Tabla Productos creada exitosamente';
END
ELSE
    PRINT 'Tabla Productos ya existe';
GO

-- =============================================
-- 3. Tabla Compras
-- =============================================
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[Compras]') AND type in (N'U'))
BEGIN
    CREATE TABLE [dbo].[Compras] (
        [IdCompra] INT IDENTITY(1,1) NOT NULL,
        [FechaCompra] DATETIME2 NOT NULL DEFAULT GETDATE(),
        [IdProveedor] INT NOT NULL,
        [Observaciones] NVARCHAR(200) NULL,
        [NumeroFactura] NVARCHAR(50) NULL,
        [Procesada] BIT NOT NULL DEFAULT 0,

        CONSTRAINT [PK_Compras] PRIMARY KEY CLUSTERED ([IdCompra] ASC),
        CONSTRAINT [FK_Compras_Proveedores] FOREIGN KEY ([IdProveedor])
            REFERENCES [dbo].[Proveedores] ([IdProveedor]) ON DELETE NO ACTION
    );

    -- Índices
    CREATE INDEX [IX_Compras_Proveedor] ON [dbo].[Compras] ([IdProveedor]);
    CREATE INDEX [IX_Compras_Fecha] ON [dbo].[Compras] ([FechaCompra]);

    PRINT 'Tabla Compras creada exitosamente';
END
ELSE
    PRINT 'Tabla Compras ya existe';
GO

-- =============================================
-- 4. Tabla DetalleCompra
-- =============================================
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[DetallesCompra]') AND type in (N'U'))
BEGIN
    CREATE TABLE [dbo].[DetallesCompra] (
        [IdDetalleCompra] INT IDENTITY(1,1) NOT NULL,
        [IdCompra] INT NOT NULL,
        [IdProducto] INT NOT NULL,
        [Cantidad] INT NOT NULL,
        [PrecioUnitarioCompra] DECIMAL(18,2) NOT NULL,
        [Subtotal] AS ([Cantidad] * [PrecioUnitarioCompra]) PERSISTED,

        CONSTRAINT [PK_DetallesCompra] PRIMARY KEY CLUSTERED ([IdDetalleCompra] ASC),
        CONSTRAINT [FK_DetallesCompra_Compras] FOREIGN KEY ([IdCompra])
            REFERENCES [dbo].[Compras] ([IdCompra]) ON DELETE CASCADE,
        CONSTRAINT [FK_DetallesCompra_Productos] FOREIGN KEY ([IdProducto])
            REFERENCES [dbo].[Productos] ([IdProducto]) ON DELETE NO ACTION
    );

    -- Índices
    CREATE INDEX [IX_DetallesCompra_Compra] ON [dbo].[DetallesCompra] ([IdCompra]);
    CREATE INDEX [IX_DetallesCompra_Producto] ON [dbo].[DetallesCompra] ([IdProducto]);

    PRINT 'Tabla DetallesCompra creada exitosamente';
END
ELSE
    PRINT 'Tabla DetallesCompra ya existe';
GO

-- =============================================
-- 5. Tabla Ventas
-- =============================================
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[Ventas]') AND type in (N'U'))
BEGIN
    CREATE TABLE [dbo].[Ventas] (
        [IdVenta] INT IDENTITY(1,1) NOT NULL,
        [FechaVenta] DATETIME2 NOT NULL DEFAULT GETDATE(),
        [NombreCliente] NVARCHAR(100) NULL,
        [TelefonoCliente] NVARCHAR(20) NULL,
        [Observaciones] NVARCHAR(200) NULL,
        [NumeroFactura] NVARCHAR(50) NULL,
        [Procesada] BIT NOT NULL DEFAULT 0,

        CONSTRAINT [PK_Ventas] PRIMARY KEY CLUSTERED ([IdVenta] ASC)
    );

    -- Índices
    CREATE INDEX [IX_Ventas_Fecha] ON [dbo].[Ventas] ([FechaVenta]);
    CREATE INDEX [IX_Ventas_Cliente] ON [dbo].[Ventas] ([NombreCliente]);

    PRINT 'Tabla Ventas creada exitosamente';
END
ELSE
    PRINT 'Tabla Ventas ya existe';
GO

-- =============================================
-- 6. Tabla DetalleVenta
-- =============================================
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[DetallesVenta]') AND type in (N'U'))
BEGIN
    CREATE TABLE [dbo].[DetallesVenta] (
        [IdDetalleVenta] INT IDENTITY(1,1) NOT NULL,
        [IdVenta] INT NOT NULL,
        [IdProducto] INT NOT NULL,
        [Cantidad] INT NOT NULL,
        [PrecioUnitarioVenta] DECIMAL(18,2) NOT NULL,
        [Subtotal] AS ([Cantidad] * [PrecioUnitarioVenta]) PERSISTED,

        CONSTRAINT [PK_DetallesVenta] PRIMARY KEY CLUSTERED ([IdDetalleVenta] ASC),
        CONSTRAINT [FK_DetallesVenta_Ventas] FOREIGN KEY ([IdVenta])
            REFERENCES [dbo].[Ventas] ([IdVenta]) ON DELETE CASCADE,
        CONSTRAINT [FK_DetallesVenta_Productos] FOREIGN KEY ([IdProducto])
            REFERENCES [dbo].[Productos] ([IdProducto]) ON DELETE NO ACTION
    );

    -- Índices
    CREATE INDEX [IX_DetallesVenta_Venta] ON [dbo].[DetallesVenta] ([IdVenta]);
    CREATE INDEX [IX_DetallesVenta_Producto] ON [dbo].[DetallesVenta] ([IdProducto]);

    PRINT 'Tabla DetallesVenta creada exitosamente';
END
ELSE
    PRINT 'Tabla DetallesVenta ya existe';
GO

-- =============================================
-- 7. Vistas para cálculos automáticos
-- =============================================

-- Vista para totales de compras
IF EXISTS (SELECT * FROM sys.views WHERE object_id = OBJECT_ID(N'[dbo].[vw_TotalesCompra]'))
    DROP VIEW [dbo].[vw_TotalesCompra];
GO

CREATE VIEW [dbo].[vw_TotalesCompra] AS
SELECT
    c.IdCompra,
    c.FechaCompra,
    c.IdProveedor,
    p.NombreProveedor,
    c.NumeroFactura,
    ISNULL(SUM(dc.Subtotal), 0) AS TotalCompra,
    c.Procesada
FROM [dbo].[Compras] c
INNER JOIN [dbo].[Proveedores] p ON c.IdProveedor = p.IdProveedor
LEFT JOIN [dbo].[DetallesCompra] dc ON c.IdCompra = dc.IdCompra
GROUP BY c.IdCompra, c.FechaCompra, c.IdProveedor, p.NombreProveedor, c.NumeroFactura, c.Procesada;
GO

-- Vista para totales de ventas
IF EXISTS (SELECT * FROM sys.views WHERE object_id = OBJECT_ID(N'[dbo].[vw_TotalesVenta]'))
    DROP VIEW [dbo].[vw_TotalesVenta];
GO

CREATE VIEW [dbo].[vw_TotalesVenta] AS
SELECT
    v.IdVenta,
    v.FechaVenta,
    v.NombreCliente,
    v.TelefonoCliente,
    v.NumeroFactura,
    ISNULL(SUM(dv.Subtotal), 0) AS TotalVenta,
    v.Procesada
FROM [dbo].[Ventas] v
LEFT JOIN [dbo].[DetallesVenta] dv ON v.IdVenta = dv.IdVenta
GROUP BY v.IdVenta, v.FechaVenta, v.NombreCliente, v.TelefonoCliente, v.NumeroFactura, v.Procesada;
GO

-- =============================================
-- 8. Datos iniciales (proveedores y productos de ejemplo)
-- =============================================

-- Insertar proveedores de ejemplo
IF NOT EXISTS (SELECT * FROM [dbo].[Proveedores] WHERE NombreProveedor = 'Laboratorios ABC')
BEGIN
    INSERT INTO [dbo].[Proveedores] (NombreProveedor, Direccion, Telefono, Email)
    VALUES
        ('Laboratorios ABC', 'Av. Principal 123', '123456789', 'ventas@labsabc.com'),
        ('Farmacéutica XYZ', 'Calle Comercial 456', '987654321', 'contacto@farmaxyz.com'),
        ('Distribuidora Médica Global', 'Boulevard Salud 789', '555123456', 'info@medicdist.com');

    PRINT 'Proveedores de ejemplo insertados';
END
ELSE
    PRINT 'Proveedores de ejemplo ya existen';
GO

-- Insertar productos de ejemplo
IF NOT EXISTS (SELECT * FROM [dbo].[Productos] WHERE NombreProducto = 'Aspirina 500mg')
BEGIN
    INSERT INTO [dbo].[Productos] (NombreProducto, Descripcion, IdProveedor, CostoCompra, PorcentajeGanancia, Stock, StockMinimo, Laboratorio)
    VALUES
        ('Aspirina 500mg', 'Analgésico y antipirético', 1, 40.00, 0.30, 50, 10, 'Laboratorios ABC'),
        ('Paracetamol 500mg', 'Analgésico y antipirético', 2, 35.00, 0.25, 75, 15, 'Farmacéutica XYZ'),
        ('Ibuprofeno 400mg', 'Antiinflamatorio no esteroideo', 1, 45.00, 0.35, 30, 8, 'Laboratorios ABC'),
        ('Amoxicilina 500mg', 'Antibiótico de amplio espectro', 3, 60.00, 0.40, 25, 5, 'Distribuidora Médica Global'),
        ('Losartan 50mg', 'Antihipertensivo', 2, 80.00, 0.45, 40, 10, 'Farmacéutica XYZ');

    PRINT 'Productos de ejemplo insertados';
END
ELSE
    PRINT 'Productos de ejemplo ya existen';
GO

-- =============================================
-- 9. Procedimientos almacenados útiles
-- =============================================

-- Procedimiento para obtener productos con bajo stock
IF EXISTS (SELECT * FROM sys.procedures WHERE object_id = OBJECT_ID(N'[dbo].[sp_ProductosBajoStock]'))
    DROP PROCEDURE [dbo].[sp_ProductosBajoStock];
GO

CREATE PROCEDURE [dbo].[sp_ProductosBajoStock]
AS
BEGIN
    SELECT
        p.IdProducto,
        p.NombreProducto,
        p.Stock,
        p.StockMinimo,
        p.PrecioVenta,
        pr.NombreProveedor,
        p.Laboratorio
    FROM [dbo].[Productos] p
    INNER JOIN [dbo].[Proveedores] pr ON p.IdProveedor = pr.IdProveedor
    WHERE p.Stock <= p.StockMinimo AND p.Activo = 1
    ORDER BY p.Stock ASC;
END;
GO

-- Procedimiento para reporte de ventas por período
IF EXISTS (SELECT * FROM sys.procedures WHERE object_id = OBJECT_ID(N'[dbo].[sp_ReporteVentasPeriodo]'))
    DROP PROCEDURE [dbo].[sp_ReporteVentasPeriodo];
GO

CREATE PROCEDURE [dbo].[sp_ReporteVentasPeriodo]
    @FechaInicio DATETIME2,
    @FechaFin DATETIME2
AS
BEGIN
    SELECT
        v.IdVenta,
        v.FechaVenta,
        v.NombreCliente,
        v.NumeroFactura,
        SUM(dv.Subtotal) AS TotalVenta,
        COUNT(dv.IdDetalleVenta) AS CantidadItems
    FROM [dbo].[Ventas] v
    INNER JOIN [dbo].[DetallesVenta] dv ON v.IdVenta = dv.IdVenta
    WHERE v.FechaVenta BETWEEN @FechaInicio AND @FechaFin
    GROUP BY v.IdVenta, v.FechaVenta, v.NombreCliente, v.NumeroFactura
    ORDER BY v.FechaVenta DESC;
END;
GO

-- =============================================
-- 10. Verificación final
-- =============================================
PRINT '';
PRINT '=============================================';
PRINT 'RESUMEN DE CREACIÓN DE BASE DE DATOS';
PRINT '=============================================';
PRINT 'Tablas creadas:';
PRINT '✓ Proveedores';
PRINT '✓ Productos (con columna calculada PrecioVenta)';
PRINT '✓ Compras';
PRINT '✓ DetallesCompra (con columna calculada Subtotal)';
PRINT '✓ Ventas';
PRINT '✓ DetallesVenta (con columna calculada Subtotal)';
PRINT '';
PRINT 'Vistas creadas:';
PRINT '✓ vw_TotalesCompra';
PRINT '✓ vw_TotalesVenta';
PRINT '';
PRINT 'Procedimientos almacenados:';
PRINT '✓ sp_ProductosBajoStock';
PRINT '✓ sp_ReporteVentasPeriodo';
PRINT '';
PRINT 'Datos de ejemplo:';
PRINT '✓ 3 Proveedores';
PRINT '✓ 5 Productos';
PRINT '=============================================';
PRINT 'BASE DE DATOS LISTA PARA USAR';
PRINT '=============================================';
GO



USE PruebaDB;
GO

-- Insertar más productos de ejemplo si no existen
IF (SELECT COUNT(*) FROM Productos) < 10
BEGIN
    INSERT INTO [dbo].[Productos] (NombreProducto, Descripcion, IdProveedor, CostoCompra, PorcentajeGanancia, Stock, StockMinimo, Laboratorio)
    VALUES
        ('Vitamina C 1000mg', 'Suplemento vitamínico', 1, 25.00, 0.40, 60, 12, 'Laboratorios ABC'),
        ('Acetaminofén 500mg', 'Analgésico y antipirético', 2, 30.00, 0.30, 80, 20, 'Farmacéutica XYZ'),
        ('Omeprazol 20mg', 'Inhibidor de bomba de protones', 3, 55.00, 0.35, 45, 10, 'Distribuidora Médica Global'),
        ('Metformina 850mg', 'Antidiabético', 1, 40.00, 0.25, 35, 8, 'Laboratorios ABC'),
        ('Atorvastatina 20mg', 'Reductor de colesterol', 2, 75.00, 0.40, 28, 6, 'Farmacéutica XYZ'),
        ('Captopril 25mg', 'Antihipertensivo', 3, 45.00, 0.30, 50, 12, 'Distribuidora Médica Global'),
        ('Diclofenaco Gel', 'Antiinflamatorio tópico', 1, 35.00, 0.45, 40, 8, 'Laboratorios ABC'),
        ('Loratadina 10mg', 'Antihistamínico', 2, 28.00, 0.35, 65, 15, 'Farmacéutica XYZ');

    PRINT 'Productos adicionales insertados exitosamente.';
END
ELSE
    PRINT 'Ya existen suficientes productos en la base de datos.';
GO












