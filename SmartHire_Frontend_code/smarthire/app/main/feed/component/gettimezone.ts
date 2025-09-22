export type timezoneAware_Type={
 timezone:string,
 timezoneAwareTimeObj:string
}
export const timeZoneinfo = () => {
    const curr = new Date();
    const timeZoneInfoIs=Intl.DateTimeFormat().resolvedOptions().timeZone;
    const options: Intl.DateTimeFormatOptions = {
    timeZone: timeZoneInfoIs,
    timeZoneName: "shortOffset",
    hour12: false,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    fractionalSecondDigits: 3,
  };
  console.log("optipons",options)
  console.log("curr",curr)

  const formatter = new Intl.DateTimeFormat("en-US", options);
  console.log("formatter",formatter)
  const parts = formatter.formatToParts(curr);
    console.log("parts", parts	)

  const year = parts.find((p) => p.type === "year")?.value;
  const month = parts.find((p) => p.type === "month")?.value;
  const day = parts.find((p) => p.type === "day")?.value;
  const hour = parts.find((p) => p.type === "hour")?.value;
  const minute = parts.find((p) => p.type === "minute")?.value;
  const second = parts.find((p) => p.type === "second")?.value;
  const fractionalSecond =
    parts.find((p) => p.type === "fractionalSecond")?.value || "000";
  const offset = parts.find((p) => p.type === "timeZoneName")?.value;  

//   // Adjust for timezone offset
//   const offset = new Intl.DateTimeFormat("en-US", {
//     timeZone: timeZoneInfoIs,
//     timeZoneName: "shortOffset",
//   })
//     .formatToParts(curr)
//     .find((p) => p.type === "timeZoneName")?.value;

//     console.log("offset", offset)

  const isoFormat = `${year}-${month}-${day}T${hour}:${minute}:${second}.${fractionalSecond}${offset}`;
//   console.log(isoFormat);

//   const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const timezoneObj:timezoneAware_Type={
    timezone:timeZoneInfoIs,
    timezoneAwareTimeObj:isoFormat
  }
return timezoneObj;
};
