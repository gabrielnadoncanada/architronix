"use client";
import React, { useEffect, useState } from "react";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const CheckoutForm = ({ customerInfo, setCustomerInfo }) => {
  const [country, setCountry] = useState("");
  const [open, setOpen] = useState();

  const [isCreateAccount, setIsCreateAccount] = useState(false);
  const [password, setPassword] = useState("");

  const handleCheckboxChange = (checked) => {
    setIsCreateAccount(checked);
    // Reset password when unchecked
    if (!checked) {
      setPassword("");
    }
  };

  const handlePasswordChange = (e) => {
    setPassword(e.target.value);
  };

  useEffect(() => {
    document.body.style.cssText = `overflow:auto !important; margin-right:0 !important`;
    setCustomerInfo({ ...customerInfo, country: country });
  }, [open]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCustomerInfo({ ...customerInfo, [name]: value, country: country });
  };

  return (
    <form>
      <div className="flex flex-col gap-7.5">
        <div className="flex flex-col justify-between gap-[22px]">
          <Input
            className={
              "rounded-none border-[1px] border-primary py-[14px] text-lg font-medium outline-none placeholder:text-primary"
            }
            onChange={handleInputChange}
            type={"text"}
            name={"first_name"}
            placeholder={"First name *"}
          />
          <Input
            className={
              "rounded-none border-[1px] border-primary py-[14px] text-lg font-medium outline-none placeholder:text-primary"
            }
            onChange={handleInputChange}
            type={"text"}
            name={"last_name"}
            placeholder={"Last name *"}
          />
        </div>
        <div>
          <Input
            className={
              "rounded-none border-[1px] border-primary py-[14px] text-lg font-medium outline-none placeholder:text-primary"
            }
            onChange={handleInputChange}
            type={"text"}
            name={"company_name"}
            placeholder={"Company name"}
          />
        </div>
        <div>
          <Select onOpenChange={setOpen} onValueChange={setCountry}>
            <SelectTrigger className="h-15 rounded-none border-[1px] border-primary py-[14px] text-lg font-medium text-primary outline-none focus:ring-offset-0">
              <SelectValue placeholder="Country/Region *" />
            </SelectTrigger>
            <SelectContent className="rounded-none bg-primary py-[14px]">
              <SelectItem
                value="united-states"
                className="focus:text-accent-transparent cursor-pointer text-lg font-medium text-secondary-foreground focus:bg-transparent">
                United States
              </SelectItem>
              <SelectItem
                value="united-kingdom"
                className="focus:text-accent-transparent cursor-pointer text-lg font-medium text-secondary-foreground focus:bg-transparent">
                United Kingdom
              </SelectItem>
              <SelectItem
                value="bangladesh"
                className="focus:text-accent-transparent cursor-pointer text-lg font-medium text-secondary-foreground focus:bg-transparent">
                Bangladesh
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Input
            className={
              "rounded-none border-[1px] border-primary py-[14px] text-lg font-medium outline-none placeholder:text-primary"
            }
            onChange={handleInputChange}
            type={"text"}
            name={"house_number"}
            placeholder={"House number & Street name"}
          />
        </div>
        <div>
          <Input
            className={
              "rounded-none border-[1px] border-primary py-[14px] text-lg font-medium outline-none placeholder:text-primary"
            }
            onChange={handleInputChange}
            type={"text"}
            name={"apartment"}
            placeholder={"Apartment, suit, unit, etc (optional)"}
          />
        </div>
        <div>
          <Input
            className={
              "rounded-none border-[1px] border-primary py-[14px] text-lg font-medium outline-none placeholder:text-primary"
            }
            onChange={handleInputChange}
            type={"text"}
            name={"city"}
            placeholder={"Town/city *"}
          />
        </div>
        <div className="flex flex-col justify-between gap-[22px]">
          <Input
            className={
              "rounded-none border-[1px] border-primary py-[14px] text-lg font-medium outline-none placeholder:text-primary"
            }
            onChange={handleInputChange}
            type={"text"}
            name={"postcode"}
            placeholder={"Postcode *"}
          />
          <Input
            className={
              "rounded-none border-[1px] border-primary py-[14px] text-lg font-medium outline-none placeholder:text-primary"
            }
            onChange={handleInputChange}
            type={"text"}
            name={"phone"}
            placeholder={"Phone *"}
          />
        </div>
        <div>
          <Input
            className={
              "rounded-none border-[1px] border-primary py-[14px] text-lg font-medium outline-none placeholder:text-primary"
            }
            onChange={handleInputChange}
            type={"email"}
            name={"email"}
            placeholder={"Email Address *"}
          />
        </div>
      </div>
      <div className="mt-[18px] flex items-center gap-4">
        <Checkbox
          id="terms"
          className="flex h-[14px] w-[14px] items-center justify-center rounded-none"
          checked={isCreateAccount}
          onCheckedChange={handleCheckboxChange}
          data-state={isCreateAccount ? "checked" : "unchecked"}
        />
        <Label htmlFor="terms" className="text-lg font-semibold text-primary">
          Create an account?
        </Label>
      </div>

      {isCreateAccount && (
        <div className="mt-1 w-full lg:w-6/12">
          <Input
            className={
              "rounded-none border-[1px] border-primary py-[14px] text-lg font-medium outline-none placeholder:text-primary"
            }
            onChange={handlePasswordChange}
            type="password"
            name="password"
            value={password}
            placeholder="Enter your password*"
          />
        </div>
      )}
      <span className="my-7.5 block h-[1px] w-full bg-secondary"></span>
      <Textarea
        className={
          "mt-11 min-h-[200px] rounded-none border-[1px] border-primary py-[14px] text-lg font-medium outline-none placeholder:text-primary"
        }
        onChange={handleInputChange}
        placeholder={"Order notes (optional)"}
        name={"notes"}
      />
    </form>
  );
};

export default CheckoutForm;
