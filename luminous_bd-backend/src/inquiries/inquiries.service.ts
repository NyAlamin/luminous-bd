import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Inquiry } from "./inquiry.entity";
import { CreateInquiryDto } from "./dto/create-inquiry.dto";
import { UpdateInquiryDto } from "./dto/update-inquiry.dto";

@Injectable()
export class InquiriesService {
  constructor(
    @InjectRepository(Inquiry)
    private readonly repo: Repository<Inquiry>,
  ) {}

  // Public: anyone can submit
  create(dto: CreateInquiryDto): Promise<Inquiry> {
    const inquiry = this.repo.create({
      ...dto,
      phone: dto.phone ?? null,
      relatedItemSlug: dto.relatedItemSlug ?? null,
      relatedItemType: dto.relatedItemType ?? null,
    });
    return this.repo.save(inquiry);
  }

  // Admin: get all inquiries, newest first
  findAll(): Promise<Inquiry[]> {
    return this.repo.find({ order: { createdAt: "DESC" } });
  }

  // Admin: get one inquiry
  async findOne(id: string): Promise<Inquiry> {
    const inquiry = await this.repo.findOne({ where: { id } });
    if (!inquiry) throw new NotFoundException("Inquiry not found");
    return inquiry;
  }

  // Admin: update status or send a reply
  async update(id: string, dto: UpdateInquiryDto): Promise<Inquiry> {
    const inquiry = await this.findOne(id);

    if (dto.status) inquiry.status = dto.status;

    if (dto.adminReply) {
      inquiry.adminReply = dto.adminReply;
      inquiry.repliedAt = new Date().toISOString();
      // Auto-set status to replied when a reply is sent
      inquiry.status = "replied";
    }

    return this.repo.save(inquiry);
  }

  // Admin: delete an inquiry
  async remove(id: string): Promise<{ message: string }> {
    const inquiry = await this.findOne(id);
    await this.repo.remove(inquiry);
    return { message: "Inquiry deleted" };
  }

  // Dashboard: count of new inquiries
  countNew(): Promise<number> {
    return this.repo.count({ where: { status: "new" } });
  }
}