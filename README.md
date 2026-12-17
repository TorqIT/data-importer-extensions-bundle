---
title: Data Importer
---
 
# Torq IT Data Importer Extensions

This extension adds a number of additional features to the [Pimcore Data Importer](https://github.com/pimcore/data-importer) bundle.

## Installation
```
composer require torqit/data-importer-extensions-bundle
```

Update `bundles.php`
```
return [
    //...
    Torq\PimcoreHelpersBundle\TorqPimcoreHelpersBundle::class => ['all' => true],
    TorqIT\DataImporterExtensionsBundle\TorqITDataImporterExtensionsBundle::class => ['all' => true],
];
```

Install assets
```
bin/console assets:install
```

## Path Syntax

A number of our extensions make use of the **Path** syntax that allows for Paths to be created based on values in the import. 

Take for example an Excel File:
| Year | Make | Model | Color |
| ---  | ---  | ---   | ---   |
| 2015 | GMC  | Sierra| White |
| 2001 | Chevrolet | Silverado | Blue |

To build the Path `/Products/Cars/GMC/Sierra/2015` using Path Syntax would be `/Products/Cars/$[1]/$[2]/$[0]`. The numerical values correspond to the indexes of the values in the Excel file (starting at 0).

For an XML file:

```
<Cars>
    <Car>
        <Make>GMC</Make>
        <Model>Sierra</Model>
        <Year>2015</Year>
        <Color>White</Color>
    </Car>
    <Car>
        <Make>Chevrolet</Make>
        <Model>Silverado</Model>
        <Year>2001</Year>
        <Color>Blue</Color>
    </Car>
</Cars>
```
the **Path Syntax** would use the Attribute names instead `/Products/Cars/$[Make]/$[Model]/$[Year]`

### Regex Operations

You can apply regex operations to column values by appending one or more `{}` blocks after a column reference. Two types of operations are supported:

#### Regex Extract

Use `{/pattern/flags}` to extract a matching portion of the value. If the pattern contains a capture group, the first capture group is used; otherwise the full match is returned.

For example, given a column containing `Category > Subcategory`:
- `$[0]{/^([^>]+)/}` extracts everything before the first `>` → `Category`

#### Regex Substitution

Use `{s/pattern/replacement/flags}` to perform a find-and-replace on the value (using [preg_replace](https://www.php.net/manual/en/function.preg-replace.php) syntax). Add the `g` flag to replace all occurrences; without it only the first match is replaced.

For example:
- `$[0]{s/ /-/g}` replaces all spaces with hyphens
- `$[0]{s/[^a-zA-Z0-9]//g}` strips all non-alphanumeric characters

#### Chaining Operations

Multiple `{}` blocks can be chained and will be applied in order from left to right:

`$[0]{/^([^>]+)/}{s/ /-/g}` first extracts text before `>`, then replaces spaces with hyphens.

## Data Interpreters

Data Interpreters are the supported "File Formats" that the Data Importer bundle can use. We've added a few of our own.

### Advanced XLSX Interpreter

The Advanced XLSX interpreter makes a few improvements over the default XLSX interpreter.

This interpreter uses `openspout` as the Excel parser. Open Spout XLSX parsing uses **much** less memory than the default XLSX parses which makes use of `PHPOffice`. We've seen files that required >4GB RAM on PHPOffice use less than 50MB with openspout. We've also detected a memory leak in some cases with the PHPOffice implementation where RAM gets allocated on the server and never released.

Rows are streamed one at a time for both the import and the preview, so the sheet is never held in memory as a whole. Every cell arrives as a string, or `null` when empty, formatted the way Pimcore's standard XLSX interpreter (PhpSpreadsheet `toArray()`) formats it: numbers as plain strings, booleans as `TRUE`/`FALSE`, and dates and times as Excel serial numbers (e.g. `45231`). Formula cells use the result cached in the file. The preview shows the same values the import receives.

**Upgrading from v6.4.x or earlier:** these interpreters used to pass OpenSpout's native values (integers, floats, booleans and `DateTimeImmutable` objects). Check mappings and row filters that relied on those types; for example, the row filter `row[3] == true` now also matches `"FALSE"`.


| Configuration Option   | Description                                    | 
| ---------------------- | ---------------------------------------------- |
| Header Row Number      | The row holding the column headers; rows above it are ignored and data starts on the next row. Empty rows are skipped by the parser and are not counted, so this is the Nth **non-empty** row (e.g. if rows 1–2 are blank and the headers are on row 3, use `1`). The import preview counts records the same way. |
| Unique Column Indexes  | Accepts a comma separated list of column indexes to treat as unique values. Used to filter the rows in an excel file. For example an excel file with the headers `Brand,Model,SubModel` and you want to import a unique `Brand` object for each new `Brand` you encounter. In this case, use value `0` to only take unique values from the first column in the Excel file. If you want to create a data object for each `Brand` and `Model` use `0,1` as the value.                                           |
| Row Filter             | This accepts a [Symfony Expression](https://symfony.com/doc/current/reference/formats/expression_language.html) to be applied to the rows of the Excel file. Each row in the Excel file get's handed to the expression evaluator as a variable named `row`. The expression `row[0] == 'Apple'` would only process rows where the value of the first column is Apple.


### Bulk XLSX Interpreter

This Bulk XLSX Interpreter has the same options as the Advanced XLSX Interpreter. The main difference is that the Excel file gets converted to a CSV and loaded into the Data Importer queue using `LOAD LOCAL INFILE`. This **VERY DRASTICALLY** improves the performance of loading the queue table. We've seen 200K rows loaded in <5s. Our experience with a 16GB RAM server shows that Excel files over 30K rows often are not imported successfully by the default XLSX Interpreter.

**This Feature Requires the Database Server to be configured to permit local infile / infile permissions!**

See [MySQL Documentation](https://dev.mysql.com/doc/refman/8.0/en/load-data-local-security.html#load-data-local-configuration) regarding `LOCAL INFILE`.

Also in your database connection you'll need to add the Bulk option (1001:true) in example:

```
doctrine:
    dbal:
        connections:
            default:
                host: "%env(string:DATABASE_HOST)%"
                port: 3306
                user: "%env(string:DATABASE_USER)%"
                password: "%env(string:DATABASE_PASSWORD)%"
                dbname: "%env(string:DATABASE_NAME)%"
                mapping_types: { enum: string, bit: boolean }
                server_version: "5.5.5-10.4.22-MariaDB-1:10.4.22+maria~focal"
                options:
                    1001: true
```

### Bulk CSV Interpreter

The Bulk CSV Interpreter has the same options as the regular CSV interpreter but like the Bulk XLSX Interpreter it uses `LOAD LOCAL INFILE` to queue data rows. 
Please see the [Bulk XLSX Interpreter Section](#bulk-xlsx-interpreter) for limitions and requirments.

### Bulk SQL Interpreter 

This Interpreter is to be used when using the [Bulk SQL Data Loader](#bulk-sql-data-loader).
Behind the scenes this uses the Bulk CSV Interpreter as it is very fast. If you run into errors please see the [Bulk XLSX Interpreter Section](#bulk-xlsx-interpreter) for limitions and requirments.

### XML Schema Based Preview Interpreter

This Interpreter is an expansion upon the default XML based interpreter that will load all fields defined by the provided Xsd file for use in the preview screen.

## Data Loaders

### Bulk SQL Data Loader

As of 4.0 (and pimcore data-importer 1.10) This is an extended version of the default SQL data loader which uses the Bulk CSV implementation rather than the json implementation for better performance. Note that the pimcore JSON implementation will save mapping fields by name, which the Bulk SQL saves them by index so switching back and forth may break mappings.

The SQL Data Loader uses [DBAL](https://www.doctrine-project.org/projects/dbal.html) to allow data to be loaded from a SQL source. Connections to any database supported by DBAL will work provided they are configured correctly inside of `database.yaml`. (Database configuration can be placed in any valid Symfony config file, provided its in the correct format as can be seen in `database.yaml`). 

To set up a Bulk SQL loader

1. Create a new connection in `database.yaml` or if using the Pimcore database skip this step. ![SQL Loader Configuration](docs/img/sql_loader_config.png)
2. Select the correct connection from the **Connection Name** dropdown
3. Provide a valid query using the Select, where, from, Group By, and Limit fields.
4. Ensure to select **Bulk SQL** under File Format! This loader produces a CSV file as part of loading the SQL.

## Data Targets

Data Targets control where data flows as its being mapped to Data Objects.

### Advanced Classification Store

This is the same as the [Classification Store](https://pimcore.com/docs/platform/Data_Importer/Configuration/Mapping_Configuration/Data_Target/#classification-store) Data Target except it adds the `Overwrite` options as seen on the `Direct` Data Target. 

### Image Gallery Appender

This can be used to add an image into an Image Gallery field.

### Multiselect Merge

Appends values into a Multiselect field instead of replacing it. The `Direct` Data Target overwrites the whole field, so a source that only lists the values to add (e.g. one more website for a batch of products) would wipe the rest.

The mapped value must be an array (use an operator such as `Explode` first); a scalar is treated as a single value and is never split. Values are trimmed, empties dropped and duplicates removed. Existing values keep their order and new values are appended in input order. An empty source never clears the field and no change is written when nothing new arrives. Supports the same field name forms as `Direct` (plain, localized, object brick attribute).

### Property

This is used to set a property on a Data Object.

### Tags

This is used to add tags on a Data Object.

### Object Brick

Interprets the mapped value as an object brick type name and ensures a brick of that type exists in the configured brick container field. Combine it with a value mapping operator (e.g. Conditional Conversion) to translate source values into brick type names. The optional `Remove Bricks Of Other Types` setting marks bricks of any other type for deletion, so a type change in the source data swaps the brick.

### Object Brick Field

Writes the mapped value into the configured attribute of whatever brick type is currently set in the brick container, without the mapping needing to know the brick type up front (e.g. a brick resolved by the Object Brick Data Target earlier in the same mapping). Bricks that do not define the attribute are skipped. Supports the same `Overwrite` options as the `Direct` Data Target.


## Operators

### As Country Code

Operating on an input string that is expected to be either a 2- or 3- character Country Code, filters this input to the valid 2-character Country Code (or blank if none is found).

### Constants

This operator simply returns a constant string. Useful if wanting to control `OBJECT_TYPE` object or variant.

### SafeKey

This ensure that a value is cleaned to be a valid Key value.

### Import Asset Advanced

This allows two additional pieces of functionality when importing an asset:

**Path** Uses the **Path Syntax** described above to store the asset in a specified folder.

**URL Property** Specifies the name of the property on the asset to store the source URL the asset was captured from.

### Arithmetic

This allows you to apply addition, subtraction, multiplication, or division with a defined constant and your value.

### Regex Replace

This allows you to do string replaces using [preg_replace](https://www.php.net/manual/en/function.preg-replace.php)

### Filter Empty

Removes the empty values (`null`, `''`, `[]`) from an array and re-indexes it. `0` and `'0'` are kept. Returns nothing when the input is not an array.

### Index At

Returns the element at the configured index or key of an array, for example `0` for the first element or `sku` for a named key.

### If Not Empty

Replaces every non-empty value with the configured value and leaves empty values untouched. Useful to turn "has a value" into a flag or a fixed option.

### As HTML List

Splits a string on the configured delimiter (default `|`) and returns an HTML bulleted list (`<ul><li>…</li></ul>`). Items are trimmed and HTML-escaped, and empty items are dropped. Use `\n`, `\r` or `\t` in the delimiter for a line break or tab. When the input is an array, the items of every element go into one list.

### Load or Create Data Object

Loads a data object by ID, path or attribute, with the same settings as the core **Load Data Object** operator. With the attribute strategy it can also create the object when none is found: **Create If Not Found** creates it in **Create Path** under a key made from the input value, sets the selected attribute to that value, and publishes it when **Publish On Create** is on. Objects are not created in a preview.

Its type is `loadOrCreateDataObject`. Up to v7 this operator replaced the core one under the type `loadDataObject`; the core operator is now left as it is. A config that uses `loadDataObject` with `createIfNotFound` no longer creates objects until its type is changed to `loadOrCreateDataObject`.

## Element Loading

### Advanced Path Strategy

This allows loading objects using the **Path** syntax described earlier in this ReadMe.

Using the example Excel file in the **Path** section you could load the Data Object at `/Products/Cars/GMC/Sierra/2015` using Path Syntax `/Products/Cars/$[1]/$[2]/$[0]`. 

### Advanced Path With Slash Strategy

Works like the Advanced Path Strategy, except that a slash inside a value starts a new folder level, so one column can hold several levels of the path. With `/Products/$[0]` and a value of `Cars/GMC`, the object is loaded from `/Products/Cars/GMC`. It does not support the regex operations.

**A missing column or an empty value is dropped from the path, not treated as an error.** With `/Products/$[0]/$[1]` and an empty `$[1]`, the path becomes `/Products/<value of 0>`, and an object of the same class at that path is loaded and updated. Use it only where the columns of the path are always filled, or filter the empty rows out first.

### Property

This allows a data object to be loaded based on the value of a property stored on it.

**This assumes that the property value is unique**. If a non-unique value exists, it'll be a random object returned that matches the criteria.


## Element Creation

### Advanced Parent Strategy

This allows locating objects using the **Path** syntax described earlier in this ReadMe.

Using the example Excel file in the **Path** section you could create a Data Object with parent `/Products/Cars/GMC/Sierra/2015` using Path Syntax `/Products/Cars/$[1]/$[2]/$[0]`. 

### Advanced Parent With Slash Strategy

Works like the Advanced Parent Strategy, building the path the same way as the Advanced Path With Slash Strategy above. Empty values are dropped here too: the element goes into the shorter path, and into the root folder when every value of a path such as `/$[0]/$[1]` is empty. Start the path with a fixed folder to avoid that.

### Advanced Parent Fallback On Error Strategy

Works like the Advanced Parent Strategy, and also uses the **Fallback Path** when the row has no value for a column of the path: the column is missing, or its value is empty. The fallback folder is created if it does not exist.

### Find Parent (Advanced Fallback) Strategy

Extends the stock Find Parent strategy. When the parent object is not found, the element is placed in the **Advanced Fallback Parent**, a folder built with the **Path** syntax (slashes inside values start a new folder level) and created if it does not exist. Empty values are dropped from that path as described for the Advanced Path With Slash Strategy. The static **Fallback Path** is used when nothing is left of it: the built path is empty, or it is the root folder, which is what a path such as `/$[0]` becomes when its values are empty. Elements are never placed in the root folder this way.

"Not found" means the lookup returned nothing. A folder found by path or ID is used as the parent. An element placed in a fallback folder is saved as a plain object, even with **Create as variant** on. A static **Fallback Path** that points to an object is treated like a found parent.

### Find Parent (Advanced Fallback + Sort Index) Strategy

Works like the Find Parent (Advanced Fallback) strategy and can also set the element's position among its siblings. When a **Sort Index Data Source Index** column is chosen, the row holds a non-negative number and the parent found is an object, the element gets that index and its parent is switched to index sorting in ascending order. A folder is never switched to index sorting: rows without a number, and elements whose parent is a folder (found by path or ID, or the fallback folder), are placed as usual.

# License

This bundle is licensed under the Pimcore Open Core License (POCL)
and is intended for use with Pimcore Platform 2025.1 and newer.

See LICENSE.md for full license text.

