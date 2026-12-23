import { ChannelType, PermissionFlagsBits, SlashCommandBuilder } from 'discord.js';

export const commands = [
  new SlashCommandBuilder()
    .setName('pet')
    .setDescription('Give Marvin the Movie Bot a head pat'),
  new SlashCommandBuilder()
    .setName('treat')
    .setDescription('Give Marvin the Middle Manager a well-earned treat'),
  new SlashCommandBuilder()
    .setName('passport')
    .setDescription('View your private Dystopian Event Passport')
    .addIntegerOption((o) => o.setName('volume').setDescription('A completed or current volume (1–5)').setMinValue(1).setMaxValue(5)),
  new SlashCommandBuilder()
    .setName('passport-admin')
    .setDescription('Manage Dystopian Event Passport stamps')
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild)
    .addSubcommand((s) => s.setName('event-add').setDescription('Register an event role and its permanent stamp')
      .addRoleOption((o) => o.setName('role').setDescription('Role that awards this stamp').setRequired(true))
      .addStringOption((o) => o.setName('name').setDescription('Event name shown in records').setRequired(true).setMaxLength(100))
      .addAttachmentOption((o) => o.setName('stamp').setDescription('Transparent PNG/WebP stamp artwork').setRequired(true))
      .addBooleanOption((o) => o.setName('backfill').setDescription('Award it to members who already have the role (default: yes)')))
    .addSubcommand((s) => s.setName('event-list').setDescription('List registered event stamps'))
    .addSubcommand((s) => s.setName('event-remove').setDescription('Stop a role from awarding new stamps')
      .addRoleOption((o) => o.setName('role').setDescription('Registered event role').setRequired(true)))
    .addSubcommand((s) => s.setName('grant').setDescription('Manually grant a registered event stamp')
      .addUserOption((o) => o.setName('member').setDescription('Member receiving the stamp').setRequired(true))
      .addRoleOption((o) => o.setName('role').setDescription('Registered event role').setRequired(true))),
  new SlashCommandBuilder()
    .setName('movie')
    .setDescription('Join movie night')
    .addSubcommand((s) => s.setName('suggest').setDescription('Nominate a movie')
      .addStringOption((o) => o.setName('title').setDescription('Movie title').setRequired(true).setMaxLength(100)))
    .addSubcommand((s) => s.setName('status').setDescription('Show this week’s movie-night status')),
  new SlashCommandBuilder()
    .setName('movie-admin')
    .setDescription('Configure movie night')
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild)
    .addSubcommand((s) => s.setName('setup').setDescription('Configure automatic movie nights')
      .addChannelOption((o) => o.setName('channel').setDescription('Movie-night channel').addChannelTypes(ChannelType.GuildText).setRequired(true))
      .addStringOption((o) => o.setName('timezone').setDescription('IANA timezone, e.g. America/Regina').setRequired(true))
      .addIntegerOption((o) => o.setName('weekday').setDescription('Watch-party day').setRequired(true)
        .addChoices(
          { name: 'Monday', value: 1 }, { name: 'Tuesday', value: 2 }, { name: 'Wednesday', value: 3 },
          { name: 'Thursday', value: 4 }, { name: 'Friday', value: 5 }, { name: 'Saturday', value: 6 }, { name: 'Sunday', value: 7 },
        ))
      .addStringOption((o) => o.setName('time').setDescription('24-hour local time, e.g. 20:00').setRequired(true))
      .addStringOption((o) => o.setName('location').setDescription('Where/how to watch').setRequired(true).setMaxLength(100))
      .addRoleOption((o) => o.setName('role').setDescription('Optional role to ping')))
    .addSubcommand((s) => s.setName('pause').setDescription('Pause automatic cycles'))
    .addSubcommand((s) => s.setName('resume').setDescription('Resume automatic cycles')),
  new SlashCommandBuilder()
    .setName('manager')
    .setDescription('Marvin the Middle Manager')
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild)
    .addSubcommand((s) => s.setName('setup').setDescription('Set the timezone used for scheduled jobs')
      .addStringOption((o) => o.setName('timezone').setDescription('IANA timezone, e.g. America/Regina').setRequired(true)))
    .addSubcommand((s) => s.setName('announce').setDescription('Schedule an exact Markdown announcement')
      .addChannelOption((o) => o.setName('channel').setDescription('Channel to post in').addChannelTypes(ChannelType.GuildText, ChannelType.GuildAnnouncement).setRequired(true))
      .addStringOption((o) => o.setName('when').setDescription('Your local time, e.g. Nov 6 2026 9am').setRequired(true))
      .addStringOption(recurrenceOption)
      .addRoleOption((o) => o.setName('role').setDescription('Optional role to ping'))
      .addRoleOption((o) => o.setName('role-2').setDescription('Optional second role to ping'))
      .addRoleOption((o) => o.setName('role-3').setDescription('Optional third role to ping'))
      .addRoleOption((o) => o.setName('role-4').setDescription('Optional fourth role to ping'))
      .addRoleOption((o) => o.setName('role-5').setDescription('Optional fifth role to ping')))
    .addSubcommand((s) => s.setName('poll').setDescription('Schedule a native Discord poll')
      .addChannelOption((o) => o.setName('channel').setDescription('Channel to post in').addChannelTypes(ChannelType.GuildText, ChannelType.GuildAnnouncement).setRequired(true))
      .addStringOption((o) => o.setName('when').setDescription('Your local time, e.g. tomorrow 9am').setRequired(true))
      .addIntegerOption((o) => o.setName('duration').setDescription('How long voting stays open').setRequired(true)
        .addChoices(
          { name: '1 hour', value: 1 }, { name: '4 hours', value: 4 }, { name: '8 hours', value: 8 },
          { name: '24 hours', value: 24 }, { name: '3 days', value: 72 }, { name: '1 week', value: 168 },
        ))
      .addStringOption(recurrenceOption)
      .addBooleanOption((o) => o.setName('multiple').setDescription('Allow people to choose multiple answers'))
      .addRoleOption((o) => o.setName('role').setDescription('Optional role to ping'))
      .addRoleOption((o) => o.setName('role-2').setDescription('Optional second role to ping'))
      .addRoleOption((o) => o.setName('role-3').setDescription('Optional third role to ping'))
      .addRoleOption((o) => o.setName('role-4').setDescription('Optional fourth role to ping'))
      .addRoleOption((o) => o.setName('role-5').setDescription('Optional fifth role to ping')))
    .addSubcommand((s) => s.setName('forum').setDescription('Schedule a forum post with tags and attachments')
      .addChannelOption((o) => o.setName('channel').setDescription('Forum channel to post in').addChannelTypes(ChannelType.GuildForum, ChannelType.GuildMedia).setRequired(true))
      .addStringOption((o) => o.setName('when').setDescription('Your local time, e.g. Nov 23 2026 9am').setRequired(true))
      .addStringOption(recurrenceOption)
      .addRoleOption((o) => o.setName('role').setDescription('Optional role to ping in the opening post'))
      .addRoleOption((o) => o.setName('role-2').setDescription('Optional second role to ping'))
      .addRoleOption((o) => o.setName('role-3').setDescription('Optional third role to ping'))
      .addRoleOption((o) => o.setName('role-4').setDescription('Optional fourth role to ping'))
      .addRoleOption((o) => o.setName('role-5').setDescription('Optional fifth role to ping'))
      .addAttachmentOption((o) => o.setName('attachment-1').setDescription('Cover image or first attachment'))
      .addAttachmentOption((o) => o.setName('attachment-2').setDescription('Optional second attachment'))
      .addAttachmentOption((o) => o.setName('attachment-3').setDescription('Optional third attachment'))
      .addAttachmentOption((o) => o.setName('attachment-4').setDescription('Optional fourth attachment')))
    .addSubcommand((s) => s.setName('list').setDescription('List upcoming scheduled jobs'))
    .addSubcommand((s) => s.setName('show').setDescription('Preview a scheduled job and its complete contents')
      .addIntegerOption((o) => o.setName('id').setDescription('Job ID from /manager list').setRequired(true).setMinValue(1)))
    .addSubcommand((s) => s.setName('cancel').setDescription('Cancel a pending scheduled job')
      .addIntegerOption((o) => o.setName('id').setDescription('Job ID from /manager list').setRequired(true).setMinValue(1)))
    .addSubcommand((s) => s.setName('response-add').setDescription('Add a custom Marvin response')
      .addStringOption((o) => o.setName('kind').setDescription('Which command uses this response').setRequired(true)
        .addChoices({ name: '/pet', value: 'pet' }, { name: '/treat', value: 'treat' })))
    .addSubcommand((s) => s.setName('response-list').setDescription('List custom Marvin responses')
      .addStringOption((o) => o.setName('kind').setDescription('Optionally show only one response type')
        .addChoices({ name: '/pet', value: 'pet' }, { name: '/treat', value: 'treat' })))
    .addSubcommand((s) => s.setName('response-remove').setDescription('Remove a custom Marvin /pet response')
      .addIntegerOption((o) => o.setName('id').setDescription('Response ID from /manager response-list').setRequired(true).setMinValue(1))),
].map((command) => command.toJSON());

function recurrenceOption(option) {
  return option.setName('recurring').setDescription('Optional repeating schedule')
    .addChoices(
      { name: 'Daily', value: 'daily' },
      { name: 'Weekly', value: 'weekly' },
      { name: 'Monthly', value: 'monthly' },
      { name: 'Annually', value: 'annually' },
    );
}
