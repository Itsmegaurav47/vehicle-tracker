# Realtime Bus tracker app

### `nodemon.json` should be placed in project directory

### Use `yarn` to install all dependencies

### Use `yarn start` to start server

## Routes

### Service Provider Routes

> Main endpoint : /api/serviceprovider

| Method | Endpoint | Body To Set       | response                               | Auth         |
| ------ | -------- | ----------------- | -------------------------------------- | ------------ |
| GET    | /        | null              | Array: Service Providers registered    | NOT Required |
| GET    | /:id     | null              | Object: Service Provider               | NOT Required |
| POST   | /        | { name, contact } | Object: Newly created Service Provider | ADMIN        |
| DELETE | /:id     | null              | Object: Deleted Service Provider       | ADMIN        |

### Bus Routes

> Main Endpoint : /api/bus

| Method | Endpoint                    | Body To Set                                                                                                        | response                                 | Auth         |
| ------ | --------------------------- | ------------------------------------------------------------------------------------------------------------------ | ---------------------------------------- | ------------ |
| GET    | /                           | null                                                                                                               | Array: Buses registered & verifed        | NOT Required |
| GET    | /active                     | null                                                                                                               | Array: Active buses                      | NOT REQUIRED |
| GET    | /:id                        | null                                                                                                               | Object: bus by id                        | NOT Required |
| GET    | /serviceprovider/:id        | null                                                                                                               | Array: Buses for Service Provider        | NOT Required |
| GET    | /busroute/:id               | null                                                                                                               | Array: Buses for Bus Route               | NOT Required |
| GET    | /active/serviceprovider/:id | null                                                                                                               | Array: Active Buses for Service Provider | NOT Required |
| GET    | /active/busroute/:id        | null                                                                                                               | Array: Active Buses for Bus Route        | NOT Required |
| POST   | /                           | { busNumber,serviceProvider,busRoute,<br>image,latitude,longitude,busOwner,phone,<br>email,password } as form data | Object: { token,refreshToken }           | NOT Required |
| DELETE | /:id                        | null                                                                                                               | Object: Deleted bus                      | ADMIN        |
| PATCH  | /updatelocation             | { latitude, longitude }                                                                                            | Object: Updated bus                      | BUS USER     |
| PATCH  | /updatelocation/:id         | { latitude, longitude }                                                                                            | Object: Updated bus                      | ADMIN        |
| PATCH  | /toggleactive               | null                                                                                                               | Object:Updated bus                       | BUS USER     |
| GET    | /unverified                 | null                                                                                                               | Array: Buses not verifed                 | ADMIN        |
| POST   | /verify/:id                 | null                                                                                                               | Object: verification message             | ADMIN        |

### BusRoute Routes

> Main Endpoint : /api/busroute

| Method | Endpoint | Body To Set            | response                                                                                                                                           | Auth         |
| ------ | -------- | ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ |
| GET    | /        | null                   | Array: Bus Routes registered                                                                                                                       | NOT Required |
| GET    | /:id     | null                   | Object: Bus Route                                                                                                                                  | NOT Required |
| POST   | /search  | { startStop, endStop } | Object: { start:{ Start Stop Object }, <br>end:{ End Stop Object }, <br>busRoutes:[ Array of Bus Routes with populated buses & service provider] } | NOT Required |
| POST   | /        | { name, coordinates }  | Object: Newly created Bus Route                                                                                                                    | ADMIN        |
| DELETE | /:id     | null                   | Object: Deleted Bus Route                                                                                                                          | ADMIN        |
| PATCH  | /:id     | null                   | Object: updated Bus Route                                                                                                                          | ADMIN        |

### Stop Routes

> Main Endpoint : /api/busstop

| Method | Endpoint      | Body To Set                     | response                           | Auth         |
| ------ | ------------- | ------------------------------- | ---------------------------------- | ------------ |
| GET    | /             | null                            | Array: Bus Stops registered        | NOT Required |
| GET    | /:id          | null                            | Object: Bus Stop                   | NOT Required |
| POST   | /useapi       | { latitude, longitude, radius } | Array: Bus Stops from API          | ADMIN        |
| POST   | /manual       | { name, location, address }     | Object: Newly created Bus Stop     | ADMIN        |
| POST   | /busroute/:id | null                            | Object: update successfull message | ADMIN        |
| DELETE | /:id          | null                            | object: deleted Bus Stop           | ADMIN        |
| PATCH  | /:id          | null                            | object: updated Stop               | ADMIN        |

### Auth Routes

> Main Endpoint : /api/auth

| Method | Endpoint              | Body To Set                                                          | response                     | Auth         |
| ------ | --------------------- | -------------------------------------------------------------------- | ---------------------------- | ------------ |
| POST   | /signup               | { email, phone, password <br> firstName,lastName,image} as form data | Object: {token,refreshToken} | NOT Required |
| POST   | /signin               | { emailorphone, password }                                           | Object: {token,refreshToken} | NOT Required |
| GET    | /getuser              | null                                                                 | Object: userdata or busdata  | LOGGED IN    |
| GET    | /refresh              | null                                                                 | Object:{token}               | LOGGED IN    |
| POST   | /api/auth/createadmin | { email, phone, password }                                           | Object: {token,refreshToken} | ADMIN        |

### User Routes

> Main Endpoint : /api/user

| Method | Endpoint            | Body To Set                     | response                        | Auth        |
| ------ | ------------------- | ------------------------------- | ------------------------------- | ----------- |
| GET    | /                   | null                            | Object: {all users}             | ADMIN       |
| PATCH  | /starttracking      | { busRoute,busStop,deviceToken} | Object: {user}                  | NORMAL USER |
| GET    | /checkfortrackedbus | null                            | Object: {sendNotification:bool} | NORMAL USER |
| PATCH  | /stoptracking       | null                            | Object: {user}                  | NORMAL USER |
| DELETE | /:id                | null                            | Object: {user}                  | ADMIN       |

> Note for Authorized routes set header `Authorization:"Bearer {token}"`

> Dependency chart

```
           BusRoute
              |
         ----------                    Service Provider
         |        |                           |
      Bus Stop    -----------------------------
                              |
                             Bus
```

<br>
<hr>
<br>
<hr>

## Models

### Service Provider Model

```javascript
{
  name: { type: String, required: true, unique: true },
  contact: { type: String, required: true },
  //Every service provider has different buses
  buses: [{ type: Types.ObjectId, required: true, ref: "Bus" }],
}
```

### Bus Model

```javascript
{
  busNumber: { type: String, required: true, minlength: 5, unique: true },
  location: {
    latitude: { type: Number, required: true },
    longitude: { type: Number, required: true },
  },
  busOwner: { type: String, required: true, minlength: 5 },
  //Every bus has one service provider
  image: { type: String, required: true }, //only path is to be stored in database
  serviceProvider: {
    type: Types.ObjectId,
    required: true,
    ref: "ServiceProvider",
  },
  //Every bus has one route
  busRoute: {
    type: Types.ObjectId,
    required: true,
    ref: "BusRoute",
  },
  //Every bus has a user id
  user: { type: Types.ObjectId, required: true, ref: "User" }
  active: { type: Types.Boolean, required: true, default: false },
  verified: { type: Boolean, required: true, default: false },
}
```

### Bus Route Model

```javascript
{
  name: { type: String, required: true },
  coordinates: {
    type: [{ latitude: Number, longitude: Number }],
    required: true,
    _id: false,
  },

  //Every bus route has different busstops in order by rank
  busStops: [{
      stop: { type: Types.ObjectId, required: true, ref: "BusStop" },
      rank: Number,
      _id: false,
    },],
  //Every bus route has different buses in order
  buses: [{ type: Types.ObjectId, required: true, ref: "Bus" }],
}
```

### Bus Stop Model

```javascript
{
  name: { type: String, required: true },
  location: {
    latitude: { type: Number, required: true },
    longitude: { type: Number, required: true },
  },
  address: { type: String },
  //Every stop can be a part of different bus routes
  busRoutes: [{ type: Types.ObjectId, required: true, ref: "BusRoute" }]
}
```

### User Model

```javascript
{
   email: { type: String, required: true },
   phone: { type: String, required: true, minlength: 5 },
   password: { type: String, required: true },
   role: { type: String, required: true, enum:["NormalUser","BusUser","Admin"] },
}
```

### UserDetails Model

```javascript
{
  firstName: { type: String, required: true, minlength: 2 },
  lastName: { type: String, required: true, minlength: 2 },
  image: { type: String, required: true }, //only path is to be stored in database
  //Every User Details has a user id
  user: { type: Types.ObjectId, required: true, ref: "User" },

  trackingParams: {
    active: { type: Boolean, required: true, default: false },
    bus: { type: Types.ObjectId, default: null, ref: "Bus" },
    busStop: { type: Types.ObjectId, default: null, ref: "BusStop" },
    deviceToken: { type: String, default: null },
  },
}
```
