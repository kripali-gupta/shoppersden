import { render, screen } from "@testing-library/react";
import Title from "./Title";
import { beforeEach, describe, expect, it, vi } from "vitest";

describe("Title Component", () => {

    beforeEach(() => {
        render(<Title />)//component needs to be render component
    })
    it(" title should have h1 component", () => {
        expect(screen.getByText("SHOPPER'S DEN")).toBeInTheDocument()
    })
    it('title should have the css class', () => {

        expect(screen.getByText("SHOPPER'S DEN")).toHaveClass("title")
    });
})