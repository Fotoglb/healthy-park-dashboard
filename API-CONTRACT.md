# Subscriptions API

## Empty mock mode and replacement

All mock list endpoints start with `[]`. Old sample records are ignored because the mock storage keys now end in `-empty-v2`. Records created through mock forms remain in browser storage. List endpoints accept `search` plus relevant exact-match fields such as `status`, `city`, `category`, `date`, and `window`. The mock applies these parameters; the real API should return the filtered array in the same record shape. Search and filter changes always make a new GET request. The UI only slices the returned array for pagination. Set the corresponding `VITE_*_API_URL` from `.env.example` to an HTTP API root and restart Vite. Detail requests use `GET /resource/:id`, and existing create forms use `POST /resource`.

Login uses `POST /login` via `VITE_AUTH_API_URL`, accepts `{ email, password, rememberMe }`, and expects `{ accessToken }`. In mock mode it returns a placeholder token.

The fixed status labels and form choice lists in the UI are interface configuration. They are not sample records. If your backend uses different values, update those choices alongside the API URLs. Older sections below describe the original endpoint shapes; references to `-v1` mock records and local-only search reflect the former sample-data implementation.
Custom frontend and mock-service input validation was removed. Any validation rules described in older sections below are historical API expectations, not checks currently enforced by the frontend.

## Orders

Set `VITE_ORDERS_API_URL` to the backend API root and restart/rebuild. `GET /orders` returns an array and `GET /orders/:id` returns one record. Fields: `{ id, customer, payment, coupon, status, deliveryFee, wallet, paidAmount }`; amounts are numeric SAR values. Statuses used by the page: `مدفوع`, `قيد المعالجة`, `منتهي`. Errors use HTTP status and optional `{ message }`; bearer token uses `access_token`; configure CORS. Mock rows persist under `healthy-park-orders-v1`. Search, filters, counters, pagination, details and Excel-compatible CSV export use fetched rows; CSV includes the filtered result set.

## Customers

Set `VITE_CUSTOMERS_API_URL` to the backend API root and restart/rebuild. `GET /customers` returns an array; `GET /customers/:id` returns one record; `POST /customers` accepts `{ name, phone, email, city }` and returns the new record with `id`, `subscriptions` and `joinedAt`, HTTP 201.
Fields are strings except `subscriptions`, a nonnegative integer; `joinedAt` is YYYY-MM-DD. Cities: `الرياض`, `جدة`, `الدمام`, `مكة`, `الخبر`. Phone accepts 9–15 digits with optional leading +; email must be valid and unique. Errors use `{ message }`. Bearer auth uses `access_token`; configure CORS. Fake records persist in `healthy-park-customers-v1` localStorage. Matching this contract allows URL-only switching.

## Marketing entities

Each page has an independent API base URL: `VITE_CAMPAIGNS_API_URL`, `VITE_REVIEWS_API_URL`, and `VITE_COMPANIES_API_URL`. Each offers `GET /campaigns`, `GET /reviews`, or `GET /companies` returning arrays, and `GET /:id` detail. Fields: campaigns `{id,name,message,audience,city,status}`, reviews `{id,customer,type,rating,comment}`, companies `{id,name,domain,order}`. Campaign creation uses `POST /campaigns` with `{name,message,audience,city,status}`; company creation uses `POST /companies` with `{name,domain,order}`. Both return a new record with `id`, HTTP 201. Set base URLs and restart/rebuild to switch. Reviews export filtered rows as Excel-compatible CSV.

## Marketing pages

Configure `VITE_ABANDONED_CARTS_API_URL` and `VITE_COUPONS_API_URL` independently, then restart/rebuild. Both expose read-only `GET /...` array and `GET /.../:id` detail endpoints.
Abandoned cart records: `{ id, customer, content, discount, total, createdAt }`; amounts are SAR numbers, date is YYYY-MM-DD.
Coupon records: `{ id, code, type, appliesTo, minSpend, usageLimit, expiresAt }`; type is `نسبة` or `ثابت`, appliesTo is a display string, amounts/counts are numbers (or usageLimit `لا محدود`), expiry is YYYY-MM-DD.
Errors use HTTP status and optional `{ message }`; Bearer auth uses `access_token`; configure CORS. Mocks persist in localStorage. Search and CSV export use fetched rows; export includes every matching row and opens in Excel (CSV, not XLSX). Coupon reference status tabs show zero for unresolved backend statuses; endpoint contract does not define coupon status.

## Operation reports

Delivery report base URL: `VITE_DELIVERY_REPORTS_API_URL`; packaging report base URL: `VITE_PACKAGING_REPORTS_API_URL`; quantity invoice base URL: `VITE_QUANTITY_REPORTS_API_URL`. Set each to the backend API root and restart/rebuild. The GET endpoints return arrays: `/delivery-reports` returns `{ id, courier, orders, status }[]`; `/packaging-reports` returns `{ id, customer, items, plan }[]`; `/quantity-reports` returns `{ id, meal, quantity }[]`. Status values for delivery are `تم التوصيل` and `مؤكد`; numeric fields use numbers. Errors use standard HTTP error status and optional `{ message }`. Bearer auth uses `access_token`; configure CORS.
Mocks persist independently in browser storage. Search/filter/pagination and details use API data. Export creates UTF-8 CSV with BOM, suitable for Excel, and exports all filtered rows rather than only the visible page; it is not an XLSX workbook. No reporting mutations are exposed.

## Branches

Set `VITE_BRANCHES_API_URL=https://your-backend.example/api` and restart/rebuild for HTTP.
`GET /branches` returns an array; `GET /branches/:id` returns one record; `POST /branches` accepts `{ city, name, type, serviceHours, active }` and returns the created record with unique `id`, HTTP 201.
`active` is boolean; remaining fields are strings. City: `مكة`, `جدة`, `الرياض`, `الخبر`, `الدمام`. Type: `توصيل` or `استلام`. Name is required, max 120 characters and unique within city. `serviceHours` is required free text, max 100 characters, e.g. `8 ص - 10 م`; it is a display label, not a machine-readable scheduling interval. Errors use `{ message }` and an HTTP error status. Bearer auth uses `access_token`; configure CORS.
Mock records persist under `healthy-park-branches-v1`. Statistics count all records, active records and delivery-type records respectively. Search and pagination use the fetched array. Matching this contract allows URL-only switching.

## Delivery areas (delivery-times screen)

The supplied reference labels this screen `أوقات التوصيل` but its table and form contain only city and region. `/delivery-times` implements those fields; it does not define time windows.
Set `VITE_DELIVERY_AREAS_API_URL=https://your-backend.example/api` and restart/rebuild.
`GET /delivery-areas` returns an array; `GET /delivery-areas/:id` returns one record; `POST /delivery-areas` accepts `{ city, region }` and returns the record with unique `id`, HTTP 201. All fields are strings.
Cities: `الرياض`, `جدة`, `الدمام`, `مكة`, `الخبر`. Region is required, max 120 characters, trimmed with repeated whitespace collapsed. City/region pairs must be unique. Errors use `{ message }` and HTTP error status. Bearer auth uses `access_token`; configure CORS.
Mock records persist under `healthy-park-delivery-areas-v1`. Counts/search/pagination use the fetched array. Matching this contract permits a URL-only switch.

## Couriers

Set `VITE_COURIERS_API_URL=https://your-backend.example/api` and restart/rebuild. If omitted, it uses `VITE_DELIVERIES_API_URL`, then the mock. Both the couriers page and delivery assignment use this client.
`GET /couriers` returns an array; `GET /couriers/:id` returns one record; `POST /couriers` accepts `{ name, username, phone, email, role }` and returns the created record with `id`, HTTP 201.
All fields are strings. Roles: `مندوب`, `مدير`, `استلام فقط`. Username is 3–50 ASCII letters, digits, dots, underscores or hyphens. Phone is 9–15 digits with optional leading +. Username and email are unique case-insensitively. Errors use `{ message }` and appropriate HTTP status. Bearer token uses `access_token`; backend enforces authorization and role permissions. This UI stores a role label and does not implement authentication or permission enforcement.
Mock data persists under `healthy-park-couriers-v1`, shared with delivery assignments; initial DR-1 through DR-5 IDs preserve existing delivery references. New couriers appear when opening the delivery page. Real courier and delivery APIs must share courier IDs. Configure CORS. Matching the contract allows URL-only switching.

## Deliveries

Set `VITE_DELIVERIES_API_URL=https://your-backend.example/api` and restart/rebuild for HTTP.
- `GET /deliveries?date=YYYY-MM-DD`: array of `{ id, date, customer, region, window, courierId, status, latitude, longitude }`.
- `GET /deliveries/:id`: one record.
- `GET /couriers`: array of `{ id, name }`.
- `POST /delivery-assignments`: `{ deliveryIds: string[], courierId: string }`; returns an array of updated delivery records. Validate all IDs atomically and reject completed deliveries; never partially assign a batch.
`courierId` is null for unassigned records. Status: `مؤكد`, `تم التوصيل`, `لم يتم الاستلام من العميل`. Window: `7-9 صباحًا`, `12-2 ظهرًا`, `5-7 مساءً`. Coordinates are numbers. Errors use HTTP error status and `{ message }`; bearer auth uses `access_token`; configure CORS.
Mock deliveries persist under `healthy-park-deliveries-v1`. Initial data covers yesterday/today/tomorrow in America/Los_Angeles. Date/status/window/search filters and CSV export work on the selected date's fetched array. Map view is explicitly a schematic using fictional coordinates, not road tiles or routing. Production geographic maps require a separate map provider integration; changing API URL only switches data transport. Selection is explicit, cleared on filter/date changes, and completed deliveries cannot be reassigned.

## Menu packages

Set `VITE_MENU_PACKAGES_API_URL=https://your-backend.example/api` and restart/rebuild for HTTP.
`GET /menu-packages` returns an array; `GET /menu-packages/:id` returns one record; `POST /menu-packages` accepts `{ plan, subscriptionType, size, dailyMeals, gender, featured }` and returns the created record with unique `id`, HTTP 201.
`dailyMeals` is an integer >= 1; `featured` is boolean. `plan` is a required name entered when creating a package. Other string choices: subscriptionType (`مجدول`, `رصيد`), size (`صغير`, `وسط`, `كبير`), gender (`رجال`, `نساء`). The subscription form gets its plan choices from `GET /menu-packages`. Errors use `{ message }` with an HTTP error status. Bearer auth uses `access_token`; configure CORS.
The mock persists under `healthy-park-menu-packages-v1` in localStorage. Search, pagination and CSV export use the full fetched list. CSV includes all search results. Options live in `src/services/menuPackages.js`. Matching this contract allows a URL-only switch.

## Package categories

Set `VITE_PACKAGE_CATEGORIES_API_URL=https://your-backend.example/api` and restart/rebuild to use HTTP.
`GET /package-categories` returns an array; `GET /package-categories/:id` returns one record; `POST /package-categories` accepts `{ category, type, company, order }` and returns the created record with unique `id`, HTTP 201.
`category`: `وجبة رئيسية` or `سناك`. `type`: `مجدول` or `رصيد`. `company`: `-`, `شركة النخبة`, or `مجموعة الواحة`. `order`: integer >= 1. Company `-` means no company. Errors use `{ message }` with an appropriate HTTP status; bearer token uses `access_token`; configure CORS.
Mock data persists under `healthy-park-package-categories-v1` in localStorage. Search and pagination run over the fetched list. Options live in `src/services/packageCategories.js`; matching this contract allows a URL-only switch.

## Menus

Set `VITE_MENUS_API_URL=https://your-backend.example/api` and restart/rebuild for HTTP.
`GET /menus` returns an array; `GET /menus/:id` returns one record; `POST /menus` accepts `{ name, category, price, discount, allergens, active, restaurant, startDate, stopDays }` and returns the record with `id` and `status`, HTTP 201.
Product fields follow the Products contract. `restaurant` is a required string, `startDate` is YYYY-MM-DD, `stopDays` is an array of Arabic weekday names (empty is allowed). `status` is `منشور` when active and `مسودة` otherwise. Errors use `{ message }` and an HTTP error status. Bearer auth uses `access_token`; configure CORS.
The form keeps the supplied reference's product fields; its expandable schedule section exposes restaurant, start date and stop days. Defaults are Healthy Park, the current Los Angeles date and Friday. Mock records persist under `healthy-park-menus-v1` in localStorage. Statistics, filtering and pagination operate on the full fetched list.

## Products

Set `VITE_PRODUCTS_API_URL=https://your-backend.example/api` and restart/rebuild to switch from the local mock to HTTP.
- `GET /products`: JSON array of all products.
- `GET /products/:id`: one product.
- `POST /products`: accepts `{ name, category, price, discount, allergens, active }`; returns the created product with unique `id` and HTTP 201.
`price` is a nonnegative number in SAR; `discount` is a percentage from 0 to 100; `active` is boolean; other fields are strings. Categories: `طبق رئيسي`, `ساندوتش`, `سناك`. Empty allergens are an empty string. Errors use `{ message }` and an appropriate HTTP status. Bearer token uses `access_token`. Configure CORS for the frontend origin.
Mock data persists in browser localStorage under `healthy-park-products-v1`. Statistics, search and pagination use the full fetched list. Matching this contract is required for URL-only switching.

## Complaints

Set `VITE_COMPLAINTS_API_URL=https://your-backend.example/api` and restart/rebuild to replace the default mock adapter.
`GET /complaints` returns an array; `GET /complaints/:id` returns one object.
Object fields: `id`, `customer`, `subscriptionId`, `reason`, `status`, `compensation` (number in SAR), `processingDays` (number), `description`.
Status values: `مفتوحة`, `تم الحل`, `قيد المعالجة`. Bearer authentication uses `access_token`.
Search, filtering, pagination and CSV export operate on the fetched array. CSV includes all filtered rows, not only the current page. Backend must support this response contract and CORS for URL-only switching.

The subscriptions page uses an Axios mock adapter with browser-local persistence by default.
Set `VITE_SUBSCRIPTIONS_API_URL=https://your-backend.example/api` in `.env` and restart Vite (rebuild for production) to use HTTP instead. No mock fallback is used for real API errors.

- `GET /subscriptions`: return a JSON array of subscription objects. Accept optional `status` and `search` query parameters; apply them server-side and return only matching records. The UI omits `status` when “الكل” is selected.
- `POST /subscriptions`: accept `{ plan, customer, city, service, coupon, status }`; return the created object with HTTP 201.
- Each object has `{ id, plan, customer, city, service, coupon, status, left, frozen }`. IDs are unique strings; left and frozen are numbers of days. Status values: `نشط`, `مجمد`, `منتهي`.
- Error response: `{ "message": "User-facing error" }` with an appropriate HTTP error status.
- Bearer authorization uses the existing `access_token`. Configure backend CORS for the frontend origin.

The backend must implement this contract for a URL-only switch. Form choices currently live in `src/services/subscriptions.js`. Mock records are stored under `healthy-park-subscriptions-v1` in localStorage and are not transferred to the backend.
