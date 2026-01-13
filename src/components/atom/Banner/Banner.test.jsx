import { render, screen } from "@testing-library/react";
import Banner from "./Banner"
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock('../../../assets/OIP.webp', () => ({
    default: 'OIP.webp',
}));

describe('BannerComponent', () => {//like classname

    beforeEach(() => {
        render(<Banner />)//component needs to be render component
    })
    it(" it should be banner component", () => {

        expect(screen.getByAltText("Shopping Banner")).toBeInTheDocument()//like assertstatement
    })
    it('should have the correct src attribute', () => {

        expect(screen.getByAltText('Shopping Banner')).toHaveAttribute("src", "OIP.webp")
    });
    it('should have the css class', () => {

        expect(screen.getByAltText('Shopping Banner')).toHaveClass("banner")
    });
})