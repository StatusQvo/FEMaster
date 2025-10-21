document.addEventListener("DOMContentLoaded", () => {
  class CarService {
    static DefaultWorkingHours = {
      from: "9:00",
      till: "20:00",
    };
    constructor(name = "", workingHours = {}) {
      this.name = name;
      this.carName = "";
      if (workingHours && Object.keys(workingHours).length > 0) {
        this.workingHours = workingHours;
      } else {
        this.workingHours = CarService.DefaultWorkingHours;
      }
    }
    repairCar(carName = "") {
      if (carName) {
        this.carName = carName;
        this.#compareTime();
      } else {
        console.error(
          "Вам необходимо указать название машины, чтобы ее отремонтировать"
        );
      }
    }
    #getTimeArray(time) {
      return time.split(":");
    }
    #compareTime() {
      const dateNow = new Date();
      const hourNow = dateNow.getHours();
      const minuteNow = dateNow.getMinutes();
      const arrWorkHoursFrom = this.#getTimeArray(this.workingHours.from);
      const arrWorkHoursTill = this.#getTimeArray(this.workingHours.till);

      if (
        hourNow < Number(arrWorkHoursFrom[0]) ||
        (hourNow === Number(arrWorkHoursFrom[0]) &&
          minuteNow < Number(arrWorkHoursFrom[1])) ||
        hourNow > Number(arrWorkHoursTill[0]) ||
        (hourNow === Number(arrWorkHoursTill[0]) &&
          minuteNow > Number(arrWorkHoursTill[1]))
      ) {
        alert("К сожалению, мы сейчас закрыты. Приходите завтра.");
      } else {
        alert(
          `Сейчас отремонтируем вашу машину ${this.carName}! Ожидайте, пожалуйста.`
        );
      }
    }
  }

  const carService = new CarService("RepairCarNow", {
    from: "8:00",
    till: "22:00",
  });
  carService.repairCar("BMW");
});
