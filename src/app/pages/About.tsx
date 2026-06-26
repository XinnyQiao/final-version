import { Target, Users, Shield, Heart, ArrowRight, MessageSquare } from 'lucide-react';
import { Link } from 'react-router';

export function About() {
  return (
    <div className="max-w-4xl mx-auto">
      {/* 使命宣言 */}
      <div className="bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 rounded-2xl shadow-xl p-12 mb-12 text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="relative z-10">
          <Target className="w-16 h-16 mx-auto mb-6" />
          <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
            消除职场信息不对称
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 leading-relaxed">
            帮助每个人找到真正属于自己的职场好去处
          </p>
        </div>
      </div>

      {/* 我们的愿景 */}
      <div className="bg-white rounded-2xl shadow-sm p-10 mb-8 border border-gray-100">
        <div className="flex items-start gap-4 mb-6">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-purple-100 rounded-xl flex items-center justify-center flex-shrink-0">
            <Heart className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">我们的愿景</h2>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                在职场中，信息不对称是求职者面临的最大挑战之一。公司招聘页面上的描述往往过于理想化，而真实的工作环境、团队氛围、发展机会却无从得知。
              </p>
              <p>
                我们相信，每一位职场人都应该有权利了解一家公司的真实情况，在做出职业选择时拥有充分的信息支持。这就是「bao.com」诞生的初衷。
              </p>
              <p>
                我们致力于打造一个真实、可信、互助的职场评价社区，让每个人都能：
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>看到来自真实员工的匿名评价</li>
                <li>了解不同公司和岗位的真实情况</li>
                <li>获得面试经验和职场建议</li>
                <li>做出更明智的职业决策</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* 核心价值观 */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-2xl shadow-sm p-8 border border-gray-100">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-blue-200 rounded-xl flex items-center justify-center mb-4">
            <Shield className="w-6 h-6 text-blue-600" />
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-3">真实可信</h3>
          <p className="text-gray-700 leading-relaxed">
            我们严格审核每一条评价，确保内容来自真实的员工和求职者。匿名机制保护用户隐私，让大家能够畅所欲言，分享真实的职场体验。
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-8 border border-gray-100">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-100 to-purple-200 rounded-xl flex items-center justify-center mb-4">
            <Users className="w-6 h-6 text-purple-600" />
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-3">社区互助</h3>
          <p className="text-gray-700 leading-relaxed">
            我们不仅是一个评价平台，更是一个互助社区。在这里，你可以与其他职场人交流经验、互相支持，共同成长。
          </p>
        </div>
      </div>

      {/* 社区守则 */}
      <div className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-2xl shadow-sm p-10 mb-8 border border-gray-100">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">社区守则</h2>
        <div className="space-y-4 text-gray-700">
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center flex-shrink-0 text-sm font-semibold">
              1
            </div>
            <p className="leading-relaxed">
              <strong className="text-gray-900">真实客观：</strong>
              分享真实的个人经历和观察，避免夸大或恶意诋毁。基于事实的评价才能真正帮助他人。
            </p>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 bg-purple-600 text-white rounded-full flex items-center justify-center flex-shrink-0 text-sm font-semibold">
              2
            </div>
            <p className="leading-relaxed">
              <strong className="text-gray-900">尊重他人：</strong>
              保持礼貌和专业，尊重不同的观点和经历。建设性的讨论比情绪化的争论更有价值。
            </p>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 bg-pink-600 text-white rounded-full flex items-center justify-center flex-shrink-0 text-sm font-semibold">
              3
            </div>
            <p className="leading-relaxed">
              <strong className="text-gray-900">保护隐私：</strong>
              不要泄露任何可能识别个人身份的信息，包括姓名、工号、具体项目细节等。
            </p>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center flex-shrink-0 text-sm font-semibold">
              4
            </div>
            <p className="leading-relaxed">
              <strong className="text-gray-900">互相帮助：</strong>
              如果你有经验和见解，不要吝啬分享。你的一句话可能改变他人的职业轨迹。
            </p>
          </div>
        </div>
      </div>

      {/* 行动号召 */}
      <div className="bg-white rounded-2xl shadow-lg p-10 text-center border border-gray-200">
        <MessageSquare className="w-16 h-16 text-blue-600 mx-auto mb-6" />
        <h2 className="text-3xl font-bold text-gray-900 mb-4">你的经历，他人的指南</h2>
        <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
          每一条真实的评价都是一盏明灯，照亮他人的求职之路。
          加入我们，分享你的职场经历，帮助更多人做出明智的选择。
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl text-lg group"
        >
          写下第一条真实评价
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

      {/* 联系我们 */}
      <div className="mt-12 text-center text-gray-600">
        <p className="mb-2">有任何问题或建议？</p>
        <a href="mailto:contact@workplace-transparency.com" className="text-blue-600 hover:text-blue-700 font-medium">
          contact@workplace-transparency.com
        </a>
      </div>
    </div>
  );
}
