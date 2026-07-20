"use client";

import { useState } from "react";

export default function Home() {
  const [note, setNote] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const owner = String(formData.get("owner") || "").trim();
    setNote(`${owner || "您"}的预约信息已记录，我们会尽快联系确认时间。`);
    form.reset();
  }

  return (
    <>
      <header className="topbar">
        <nav className="nav shell" aria-label="主导航">
          <a className="brand" href="#top" aria-label="毛茸茸小站首页">
            <span className="brand-mark">爪</span>
            <span>毛茸茸小站</span>
          </a>
          <div className="nav-links">
            <a href="#services">洗护服务</a>
            <a href="#packages">套餐价格</a>
            <a href="#process">护理流程</a>
            <a href="#booking">预约到店</a>
          </div>
          <a className="button" href="#booking">预约洗护</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <div className="shell hero-grid">
            <div>
              <p className="eyebrow">社区里的安心宠物洗护店</p>
              <h1>让每只小毛孩，干净回家。</h1>
              <p className="hero-copy">
                温柔洗护、透明价格、熟悉的护理师。我们服务小区周边的猫咪和狗狗，按性格慢慢来，让洗澡不再像一场硬仗。
              </p>
              <div className="hero-actions">
                <a className="button" href="#booking">今天预约</a>
                <a className="button alt" href="#packages">查看套餐</a>
              </div>
              <div className="trust-row" aria-label="门店亮点">
                <div className="trust-item">
                  <strong>1 对 1</strong>
                  <span>护理师全程看护</span>
                </div>
                <div className="trust-item">
                  <strong>低刺激</strong>
                  <span>按皮毛状态选用品</span>
                </div>
                <div className="trust-item">
                  <strong>可接送</strong>
                  <span>周边 3 公里预约</span>
                </div>
              </div>
            </div>
            <div className="hero-card" aria-label="宠物洗护插画">
              <img
                src="/assets/pet-grooming-hero.png"
                alt="洗护店里裹着浴巾的小狗和旁边休息的猫咪"
              />
              <div className="floating-note">
                护理前会先确认宠物性格、皮肤状态和主人要求，胆小的小朋友会预留更安静的时段。
              </div>
            </div>
          </div>
        </section>

        <section id="services">
          <div className="shell">
            <div className="section-head">
              <div>
                <h2>常用洗护服务</h2>
                <p>
                  从日常清洁到换季护理，项目清楚、步骤透明，适合社区邻里长期放心托付。
                </p>
              </div>
            </div>
            <div className="grid services">
              <article className="service-card">
                <div className="icon">泡</div>
                <h3>基础香波洗</h3>
                <p>温水冲洗、低刺激香波、吹干梳顺，适合每月日常清洁。</p>
              </article>
              <article className="service-card">
                <div className="icon">剪</div>
                <h3>造型修剪</h3>
                <p>按品种和主人喜好修剪，耳边、脚边、尾部线条都会细修。</p>
              </article>
              <article className="service-card">
                <div className="icon">梳</div>
                <h3>换季去浮毛</h3>
                <p>针对掉毛季的深度梳理，减少家里飞毛，也让皮肤更透气。</p>
              </article>
              <article className="service-card">
                <div className="icon">足</div>
                <h3>足部护理</h3>
                <p>修爪、磨甲、剃脚底毛、清洁脚垫，走路更轻快。</p>
              </article>
              <article className="service-card">
                <div className="icon">喵</div>
                <h3>猫咪舒缓洗护</h3>
                <p>分时段接待猫咪，减少等待和噪音，按耐受度调整流程。</p>
              </article>
              <article className="service-card">
                <div className="icon">护</div>
                <h3>皮毛养护加项</h3>
                <p>护毛素、局部护理、耳道清洁、泪痕清洁可按需添加。</p>
              </article>
            </div>
          </div>
        </section>

        <section className="band" id="packages">
          <div className="shell">
            <div className="section-head">
              <div>
                <h2>邻里价套餐</h2>
                <p>价格按体型和毛量微调，到店前会先说明，不临时加价。</p>
              </div>
            </div>
            <div className="grid prices">
              <article className="price-card">
                <span className="badge">日常清洁</span>
                <h3>清爽洗澡</h3>
                <div className="price">¥88 <span>起</span></div>
                <ul className="clean-list">
                  <li>基础香波洗</li>
                  <li>吹干梳顺</li>
                  <li>耳道外部清洁</li>
                  <li>脚底毛检查</li>
                </ul>
              </article>
              <article className="price-card featured">
                <span className="badge">热门推荐</span>
                <h3>洗剪全套</h3>
                <div className="price">¥168 <span>起</span></div>
                <ul className="clean-list">
                  <li>清爽洗澡全部内容</li>
                  <li>造型修剪</li>
                  <li>修爪磨甲</li>
                  <li>护理后照片反馈</li>
                </ul>
              </article>
              <article className="price-card">
                <span className="badge">换季护理</span>
                <h3>深度蓬松护理</h3>
                <div className="price">¥218 <span>起</span></div>
                <ul className="clean-list">
                  <li>去浮毛梳理</li>
                  <li>护毛素护理</li>
                  <li>局部打结处理</li>
                  <li>皮毛状态建议</li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        <section id="process">
          <div className="shell">
            <div className="section-head">
              <div>
                <h2>到店护理流程</h2>
                <p>
                  流程简单但不赶时间，尤其照顾第一次到店、胆小或年纪较大的宠物。
                </p>
              </div>
            </div>
            <div className="steps">
              <article className="step">
                <h3>预约沟通</h3>
                <p>确认体型、毛量、性格和护理需求，安排合适时间段。</p>
              </article>
              <article className="step">
                <h3>到店检查</h3>
                <p>先看皮肤、耳朵、脚垫和打结情况，再确认最终项目。</p>
              </article>
              <article className="step">
                <h3>温柔洗护</h3>
                <p>护理师全程陪同，按宠物状态调整水温、风力和休息时间。</p>
              </article>
              <article className="step">
                <h3>接回反馈</h3>
                <p>说明护理情况，给到日常梳毛、洗澡频率和皮肤观察建议。</p>
              </article>
            </div>
          </div>
        </section>

        <section className="band">
          <div className="shell">
            <div className="section-head">
              <div>
                <h2>附近邻居怎么说</h2>
                <p>熟客最多的评价不是“快”，而是“放心”和“愿意再来”。</p>
              </div>
            </div>
            <div className="grid reviews">
              <article className="review-card">
                <div className="stars">★★★★★</div>
                <p>我家小狗以前很怕吹风，这里会边安抚边慢慢吹，接回家香香软软的。</p>
                <div className="person"><span className="avatar">米</span>米粒妈妈</div>
              </article>
              <article className="review-card">
                <div className="stars">★★★★★</div>
                <p>猫咪洗澡全程都有反馈，时间也安排得安静，没有和很多狗狗一起等。</p>
                <div className="person"><span className="avatar">团</span>团子爸爸</div>
              </article>
              <article className="review-card">
                <div className="stars">★★★★★</div>
                <p>价格提前讲清楚，护理师会提醒耳朵和脚垫情况，社区店能做到这样很安心。</p>
                <div className="person"><span className="avatar">豆</span>豆豆姐姐</div>
              </article>
            </div>
          </div>
        </section>

        <section id="booking">
          <div className="shell">
            <div className="section-head">
              <div>
                <h2>预约到店</h2>
                <p>填写后我们会在营业时间内联系确认。急单建议直接电话沟通。</p>
              </div>
            </div>
            <div className="visit-grid">
              <aside className="info-panel" aria-label="门店信息">
                <h3>毛茸茸小站</h3>
                <div className="info-row">
                  <strong>地址</strong>
                  <span>晴川社区 12 号楼底商 103</span>
                </div>
                <div className="info-row">
                  <strong>电话</strong>
                  <span>021-8888-6620</span>
                </div>
                <div className="info-row">
                  <strong>营业</strong>
                  <span>周二至周日 10:00 - 20:00，周一店休</span>
                </div>
                <div className="info-row">
                  <strong>提示</strong>
                  <span>疫苗期、皮肤异常或高龄宠物，请预约时提前说明。</span>
                </div>
              </aside>
              <div className="info-panel">
                <form id="bookingForm" onSubmit={handleSubmit}>
                  <label>
                    主人姓名
                    <input type="text" name="owner" placeholder="例如：李小姐" required />
                  </label>
                  <label>
                    联系电话
                    <input type="tel" name="phone" placeholder="例如：13800000000" required />
                  </label>
                  <label>
                    宠物类型
                    <select name="pet" required defaultValue="">
                      <option value="">请选择</option>
                      <option>小型犬</option>
                      <option>中大型犬</option>
                      <option>猫咪</option>
                      <option>其他宠物</option>
                    </select>
                  </label>
                  <label>
                    想预约的服务
                    <select name="service" required defaultValue="">
                      <option value="">请选择</option>
                      <option>清爽洗澡</option>
                      <option>洗剪全套</option>
                      <option>深度蓬松护理</option>
                      <option>先咨询再决定</option>
                    </select>
                  </label>
                  <label className="wide">
                    备注
                    <textarea
                      name="message"
                      placeholder="可以写宠物名字、年龄、性格、是否怕水或怕吹风"
                    />
                  </label>
                  <div className="wide">
                    <button className="button" type="submit">提交预约</button>
                    <p className="form-note" role="status" aria-live="polite">{note}</p>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="shell">© 2026 毛茸茸小站 · 社区宠物洗护 · 温柔对待每一次见面</div>
      </footer>
    </>
  );
}
