import {
  BadRequestException, Body, Controller, Delete, Get, HttpCode,
  Param, ParseIntPipe, Patch, Post, Query,
} from '@nestjs/common';
import { parsePagination } from '../common/pagination.js';
import { validateCreate, validateUpdate } from '../common/validate-body.js';
import { CreateMenuDto } from './dto/create-menu.dto.js';
import { UpdateMenuDto } from './dto/update-menu.dto.js';
import { MenusService } from './menus.service.js';
import { menuRules } from './menus.validation.js';

@Controller({ path: 'menus', version: '1' })
export class MenusController {
  constructor(private readonly menusService: MenusService) {}

  @Get()
  findAll(
    @Query('shop') shop?: string,
    @Query('maxPrice') maxPrice?: string,
    @Query('page') page = '1',
    @Query('limit') limit = '10',
  ) {
    let maxPriceNumber: number | undefined;
    if (maxPrice !== undefined) {
      maxPriceNumber = Number(maxPrice);
      if (maxPrice.trim() === '' || !Number.isInteger(maxPriceNumber) || maxPriceNumber < 0) {
        throw new BadRequestException('maxPrice ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป');
      }
    }
    const p = parsePagination(page, limit);
    return this.menusService.findAll(shop, maxPriceNumber, p.page, p.limit);
  }

  @Get('search')
  search(@Query('q') q?: string) {
    if (!q || q.trim() === '') {
      throw new BadRequestException('ต้องระบุคำค้น q ใน Query String');
    }
    return { data: this.menusService.search(q) };
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.menusService.findOne(id);
  }

  @Post()
  create(@Body() dto: CreateMenuDto) {
    validateCreate(dto, menuRules);
    return this.menusService.create(dto);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateMenuDto) {
    validateUpdate(dto, menuRules);
    return this.menusService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.menusService.remove(id);
  }
}
